import { SalaryStructure, ISalaryStructure, EmployeeSalary, IEmployeeSalary, PayrollCycle, IPayrollCycle, Payslip, IPayslip, Employee, Attendance } from "../models/index.js";
import { PayrollEngine } from "../utils/payrollEngine.js";
import { ApiError } from "../middleware/errorHandler.js";

export class PayrollService {
  // Structures
  public static async getStructures(orgId: string): Promise<ISalaryStructure[]> {
    return SalaryStructure.find({ organizationId: orgId }).sort({ name: 1 });
  }

  public static async createStructure(data: Partial<ISalaryStructure>): Promise<ISalaryStructure> {
    return SalaryStructure.create(data);
  }

  // Employee Salary
  public static async assignEmployeeSalary(data: Partial<IEmployeeSalary>): Promise<IEmployeeSalary> {
    return EmployeeSalary.findOneAndUpdate(
      { employeeId: data.employeeId, organizationId: data.organizationId },
      { $set: data },
      { upsert: true, new: true }
    );
  }

  public static async getEmployeeSalary(empId: string, orgId?: string): Promise<IEmployeeSalary | null> {
    const query: any = { employeeId: empId };
    if (orgId) query.organizationId = orgId;
    return EmployeeSalary.findOne(query).populate("salaryStructureId");
  }

  // Cycles
  public static async getCycles(orgId: string): Promise<IPayrollCycle[]> {
    return PayrollCycle.find({ organizationId: orgId }).sort({ year: -1, month: -1 });
  }

  public static async createCycle(data: {
    organizationId: string;
    cycleName: string;
    month: number;
    year: number;
  }): Promise<IPayrollCycle> {
    const startDate = new Date(data.year, data.month - 1, 1);
    const endDate = new Date(data.year, data.month, 0);

    return PayrollCycle.create({
      ...data,
      startDate,
      endDate,
      status: "DRAFT",
    });
  }

  // Process and calculate batch payroll
  public static async calculateCycle(cycleId: string, orgId: string): Promise<IPayrollCycle> {
    const cycle = await PayrollCycle.findOne({ _id: cycleId, organizationId: orgId });
    if (!cycle) throw ApiError.notFound("Payroll cycle not found");

    const employees = await Employee.find({ organizationId: orgId, employmentStatus: "ACTIVE" });
    const structures = await SalaryStructure.find({ organizationId: orgId, status: "ACTIVE" });
    const defaultStructure = structures[0];

    // Remove existing draft payslips for this cycle
    await Payslip.deleteMany({ payrollCycleId: cycleId });

    let totalGross = 0;
    let totalDeductions = 0;
    let totalNet = 0;
    let count = 0;

    for (const emp of employees) {
      const empSalary = await EmployeeSalary.findOne({ employeeId: emp._id });
      const monthlyGross = empSalary ? empSalary.monthlyGross : 5000;
      const basic = Math.round(monthlyGross * (defaultStructure ? defaultStructure.basicPercentage / 100 : 0.5));

      const calc = PayrollEngine.calculate({
        basicSalary: basic,
        hraPercentage: defaultStructure ? defaultStructure.hraPercentage : 40,
        specialAllowancePercentage: defaultStructure ? defaultStructure.specialAllowancePercentage : 15,
        conveyance: defaultStructure ? defaultStructure.conveyanceAmount : 1600,
        medicalAllowance: defaultStructure ? defaultStructure.medicalAmount : 1250,
      });

      const payslipNo = `PAY-${cycle.year}-${String(cycle.month).padStart(2, "0")}-${emp.employeeCode}`;

      await Payslip.create({
        organizationId: orgId,
        payrollCycleId: cycleId,
        employeeId: emp._id,
        payslipNumber: payslipNo,
        month: cycle.month,
        year: cycle.year,
        paymentDate: cycle.endDate,
        workingDays: 30,
        presentDays: 30,
        unpaidDays: 0,
        basicSalary: calc.basicSalary,
        hra: calc.hra,
        specialAllowance: calc.specialAllowance,
        conveyance: calc.conveyance,
        medicalAllowance: calc.medicalAllowance,
        otherAllowancesTotal: calc.otherAllowancesTotal,
        grossSalary: calc.grossSalary,
        providentFund: calc.providentFund,
        incomeTax: calc.incomeTax,
        employeeStateInsurance: calc.employeeStateInsurance,
        professionalTax: calc.professionalTax,
        lossOfPayDeduction: calc.lossOfPayDeduction,
        otherDeductionsTotal: calc.otherDeductionsTotal,
        totalDeductions: calc.totalDeductions,
        bonus: calc.bonus,
        overtimePay: calc.overtimePay,
        netSalary: calc.netSalary,
        currency: "USD",
        earningsBreakdown: calc.breakdown.earnings,
        deductionsBreakdown: calc.breakdown.deductions,
        paymentStatus: "PENDING",
      });

      totalGross += calc.grossSalary;
      totalDeductions += calc.totalDeductions;
      totalNet += calc.netSalary;
      count += 1;
    }

    cycle.status = "CALCULATED";
    cycle.totalEmployees = count;
    cycle.totalGrossPay = totalGross;
    cycle.totalDeductions = totalDeductions;
    cycle.totalNetPay = totalNet;
    cycle.calculatedAt = new Date();
    await cycle.save();

    return cycle;
  }

  public static async approveCycle(cycleId: string, approvedBy: string): Promise<IPayrollCycle> {
    const cycle = await PayrollCycle.findById(cycleId);
    if (!cycle) throw ApiError.notFound("Payroll cycle not found");
    cycle.status = "APPROVED";
    cycle.approvedBy = approvedBy as any;
    cycle.approvedAt = new Date();
    await cycle.save();
    return cycle;
  }

  public static async processCycle(cycleId: string, processedBy: string): Promise<IPayrollCycle> {
    const cycle = await PayrollCycle.findById(cycleId);
    if (!cycle) throw ApiError.notFound("Payroll cycle not found");
    cycle.status = "PROCESSED";
    cycle.processedBy = processedBy as any;
    cycle.processedAt = new Date();
    await cycle.save();

    // Mark all payslips as paid
    await Payslip.updateMany({ payrollCycleId: cycleId }, { $set: { paymentStatus: "PAID" } });

    return cycle;
  }

  public static async getPayslips(cycleId: string): Promise<IPayslip[]> {
    return Payslip.find({ payrollCycleId: cycleId }).populate("employeeId").sort({ payslipNumber: 1 });
  }

  public static async getAllPayslips(orgId: string, month?: number, year?: number): Promise<IPayslip[]> {
    const query: any = { organizationId: orgId };
    if (month) query.month = month;
    if (year) query.year = year;
    return Payslip.find(query).populate("employeeId").sort({ year: -1, month: -1, createdAt: -1 });
  }

  public static async getEmployeePayslips(empId: string, orgId?: string): Promise<IPayslip[]> {
    const query: any = { employeeId: empId };
    if (orgId) query.organizationId = orgId;
    return Payslip.find(query).sort({ year: -1, month: -1 });
  }

  public static async runBatch(orgId: string, month: number, year: number): Promise<IPayrollCycle> {
    const cycleName = `Payroll Cycle ${year}-${String(month).padStart(2, "0")}`;
    let cycle: any = await PayrollCycle.findOne({ organizationId: orgId, month, year });
    if (!cycle) {
      cycle = await this.createCycle({
        organizationId: orgId,
        cycleName,
        month,
        year,
      });
    }
    return this.calculateCycle(cycle._id.toString(), orgId);
  }
}
