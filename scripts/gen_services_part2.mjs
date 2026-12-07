import { writeService } from "./service_writer.mjs";

writeService("RecruitmentService.ts", `
import { JobRequisition, IJobRequisition, Candidate, ICandidate, Interview, IInterview, OfferLetter, IOfferLetter, Employee, User } from "../models/index.js";
import { ApiError } from "../middleware/errorHandler.js";
import { hashPassword } from "../utils/password.js";
import { UserRole } from "../config/index.js";

export class RecruitmentService {
  // Jobs
  public static async getJobs(orgId: string, filters: any): Promise<IJobRequisition[]> {
    const query: any = { organizationId: orgId };
    if (filters.status) query.status = filters.status;
    if (filters.departmentId) query.departmentId = filters.departmentId;
    return JobRequisition.find(query).populate("departmentId designationId hiringManagerId recruiterId").sort({ createdAt: -1 });
  }

  public static async getJobById(id: string, orgId?: string): Promise<IJobRequisition> {
    const query: any = { _id: id };
    if (orgId) query.organizationId = orgId;
    const job = await JobRequisition.findOne(query).populate("departmentId designationId hiringManagerId recruiterId");
    if (!job) throw ApiError.notFound("Job requisition not found");
    return job;
  }

  public static async createJob(data: Partial<IJobRequisition>): Promise<IJobRequisition> {
    return JobRequisition.create(data);
  }

  public static async updateJob(id: string, data: Partial<IJobRequisition>, orgId?: string): Promise<IJobRequisition> {
    const query: any = { _id: id };
    if (orgId) query.organizationId = orgId;
    const job = await JobRequisition.findOneAndUpdate(query, { $set: data }, { new: true });
    if (!job) throw ApiError.notFound("Job requisition not found");
    return job;
  }

  // Candidates
  public static async getCandidates(orgId: string, filters: any): Promise<ICandidate[]> {
    const query: any = { organizationId: orgId };
    if (filters.jobRequisitionId) query.jobRequisitionId = filters.jobRequisitionId;
    if (filters.stage) query.stage = filters.stage;
    return Candidate.find(query).populate("jobRequisitionId").sort({ appliedDate: -1 });
  }

  public static async getCandidateById(id: string, orgId?: string): Promise<ICandidate> {
    const query: any = { _id: id };
    if (orgId) query.organizationId = orgId;
    const cand = await Candidate.findOne(query).populate("jobRequisitionId hiredEmployeeId");
    if (!cand) throw ApiError.notFound("Candidate not found");
    return cand;
  }

  public static async createCandidate(data: Partial<ICandidate>): Promise<ICandidate> {
    return Candidate.create(data);
  }

  public static async updateCandidateStage(id: string, stage: string, notes?: string, orgId?: string): Promise<ICandidate> {
    const query: any = { _id: id };
    if (orgId) query.organizationId = orgId;
    const update: any = { $set: { stage } };
    if (notes) {
      update.$push = { notes: { author: "System/Recruiter", content: notes, createdAt: new Date() } };
    }
    const cand = await Candidate.findOneAndUpdate(query, update, { new: true });
    if (!cand) throw ApiError.notFound("Candidate not found");
    return cand;
  }

  // Convert hired candidate to employee
  public static async hireCandidate(
    candidateId: string,
    data: {
      employeeCode: string;
      joiningDate: Date;
      departmentId: string;
      designationId: string;
      branchId?: string;
      managerId?: string;
      salary: number;
    },
    orgId: string
  ): Promise<{ employee: any; user: any }> {
    const candidate = await Candidate.findOne({ _id: candidateId, organizationId: orgId });
    if (!candidate) throw ApiError.notFound("Candidate not found");

    const tempPassword = "Password123!";
    const passwordHash = await hashPassword(tempPassword);

    const user = await User.create({
      email: candidate.email.toLowerCase(),
      passwordHash,
      role: UserRole.EMPLOYEE,
      organizationId: orgId,
      status: "ACTIVE",
    });

    const employee = await Employee.create({
      organizationId: orgId,
      branchId: data.branchId,
      departmentId: data.departmentId,
      designationId: data.designationId,
      managerId: data.managerId,
      userId: user._id,
      employeeCode: data.employeeCode.toUpperCase(),
      firstName: candidate.firstName,
      lastName: candidate.lastName,
      email: candidate.email.toLowerCase(),
      phone: candidate.phone,
      joiningDate: data.joiningDate,
      employmentType: "FULL_TIME",
      employmentStatus: "PROBATION",
      skills: candidate.skills,
      address: { street: "", city: "", state: "", country: "", postalCode: "" },
      emergencyContact: { name: "", relationship: "", phone: "" },
      bankDetails: { bankName: "", accountName: "", accountNumber: "", routingOrIfsc: "" },
      taxDetails: { taxIdentificationNumber: "", ssnOrPan: "" },
    });

    user.employeeId = employee._id;
    await user.save();

    candidate.stage = "HIRED";
    candidate.hiredEmployeeId = employee._id;
    await candidate.save();

    await JobRequisition.findByIdAndUpdate(candidate.jobRequisitionId, { $inc: { hiredCount: 1 } });

    return { employee, user };
  }

  // Interviews
  public static async getInterviews(orgId: string, filters: any): Promise<IInterview[]> {
    const query: any = { organizationId: orgId };
    if (filters.candidateId) query.candidateId = filters.candidateId;
    if (filters.status) query.status = filters.status;
    return Interview.find(query).populate("candidateId jobRequisitionId interviewerIds").sort({ scheduledAt: 1 });
  }

  public static async scheduleInterview(data: Partial<IInterview>): Promise<IInterview> {
    return Interview.create(data);
  }

  public static async recordInterviewFeedback(id: string, feedback: any, orgId?: string): Promise<IInterview> {
    const query: any = { _id: id };
    if (orgId) query.organizationId = orgId;
    const interview = await Interview.findOneAndUpdate(
      query,
      { $set: { feedback: { ...feedback, submittedAt: new Date() }, status: "COMPLETED" } },
      { new: true }
    );
    if (!interview) throw ApiError.notFound("Interview not found");
    return interview;
  }

  // Offers
  public static async createOffer(data: Partial<IOfferLetter>): Promise<IOfferLetter> {
    return OfferLetter.create(data);
  }

  public static async getOffers(orgId: string): Promise<IOfferLetter[]> {
    return OfferLetter.find({ organizationId: orgId }).populate("candidateId jobRequisitionId designationId departmentId");
  }

  public static async updateOfferStatus(id: string, status: string, orgId?: string): Promise<IOfferLetter> {
    const query: any = { _id: id };
    if (orgId) query.organizationId = orgId;
    const offer = await OfferLetter.findOneAndUpdate(query, { $set: { status, decisionAt: new Date() } }, { new: true });
    if (!offer) throw ApiError.notFound("Offer letter not found");
    return offer;
  }
}
`);

writeService("OnboardingService.ts", `
import { Onboarding, IOnboarding, Employee } from "../models/index.js";
import { ApiError } from "../middleware/errorHandler.js";

export class OnboardingService {
  public static async getByOrg(orgId: string): Promise<IOnboarding[]> {
    return Onboarding.find({ organizationId: orgId }).populate("employeeId buddyId").sort({ createdAt: -1 });
  }

  public static async getByEmployeeId(empId: string, orgId?: string): Promise<IOnboarding> {
    const query: any = { employeeId: empId };
    if (orgId) query.organizationId = orgId;
    const ob = await Onboarding.findOne(query).populate("employeeId buddyId");
    if (!ob) throw ApiError.notFound("Onboarding record not found");
    return ob;
  }

  public static async create(data: Partial<IOnboarding>): Promise<IOnboarding> {
    const defaultChecklist = [
      { id: "doc_1", title: "Submit Signed Offer Letter & Employment Contract", category: "DOCUMENT" as const, isCompleted: false },
      { id: "doc_2", title: "Submit Government ID Proof & Tax Identification", category: "DOCUMENT" as const, isCompleted: false },
      { id: "doc_3", title: "Submit Bank Account & Routing Information", category: "DOCUMENT" as const, isCompleted: false },
      { id: "it_1", title: "Provision Corporate Laptop & Developer Environment", category: "IT_SETUP" as const, isCompleted: false },
      { id: "it_2", title: "Configure Corporate Email, Slack, and VPN Access", category: "IT_SETUP" as const, isCompleted: false },
      { id: "hr_1", title: "Complete HR Benefits & Health Insurance Orientation", category: "HR_ORIENTATION" as const, isCompleted: false },
      { id: "hr_2", title: "1-on-1 Introduction Meeting with Department Manager & Buddy", category: "HR_ORIENTATION" as const, isCompleted: false },
      { id: "pol_1", title: "Read and Electronically Acknowledge Code of Conduct & IT Policies", category: "POLICY" as const, isCompleted: false },
      { id: "trn_1", title: "Complete Mandatory Information Security Awareness Training", category: "TRAINING" as const, isCompleted: false },
    ];

    return Onboarding.create({
      ...data,
      checklist: data.checklist && data.checklist.length > 0 ? data.checklist : defaultChecklist,
      completionPercentage: 0,
      status: "IN_PROGRESS",
    });
  }

  public static async toggleChecklistItem(onboardingId: string, itemId: string, isCompleted: boolean, completedBy?: string): Promise<IOnboarding> {
    const ob = await Onboarding.findById(onboardingId);
    if (!ob) throw ApiError.notFound("Onboarding record not found");

    const item = ob.checklist.find(c => c.id === itemId);
    if (!item) throw ApiError.notFound("Checklist item not found");

    item.isCompleted = isCompleted;
    item.completedAt = isCompleted ? new Date() : undefined;
    if (completedBy) item.completedBy = completedBy as any;

    const completedCount = ob.checklist.filter(c => c.isCompleted).length;
    ob.completionPercentage = Math.round((completedCount / ob.checklist.length) * 100);
    if (ob.completionPercentage === 100) {
      ob.status = "COMPLETED";
    } else {
      ob.status = "IN_PROGRESS";
    }

    await ob.save();
    return ob;
  }
}
`);

writeService("AttendanceService.ts", `
import { Attendance, IAttendance, AttendanceCorrection, IAttendanceCorrection, Shift } from "../models/index.js";
import { AttendanceEngine } from "../utils/attendanceEngine.js";
import { ApiError } from "../middleware/errorHandler.js";

export class AttendanceService {
  public static async checkIn(empId: string, orgId: string, ip?: string, notes?: string): Promise<IAttendance> {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const existing = await Attendance.findOne({ employeeId: empId, organizationId: orgId, date: today });
    if (existing && existing.checkIn) {
      throw ApiError.badRequest("Employee has already checked in today");
    }

    const now = new Date();
    // Fetch default shift or 09:00 - 18:00
    const shift = await Shift.findOne({ organizationId: orgId, status: "ACTIVE" });
    const shiftStart = shift ? shift.startTime : "09:00";
    const grace = shift ? shift.graceMinutes : 15;

    const calc = AttendanceEngine.calculate({
      checkIn: now,
      shiftStartTime: shiftStart,
      shiftEndTime: shift ? shift.endTime : "18:00",
      graceMinutes: grace,
    });

    return Attendance.create({
      organizationId: orgId,
      employeeId: empId,
      date: today,
      checkIn: now,
      shiftId: shift?._id,
      isLate: calc.isLate,
      lateMinutes: calc.lateMinutes,
      status: "PRESENT",
      checkInIp: ip,
      checkInNotes: notes,
    });
  }

  public static async checkOut(empId: string, orgId: string, ip?: string): Promise<IAttendance> {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const record = await Attendance.findOne({ employeeId: empId, organizationId: orgId, date: today });
    if (!record || !record.checkIn) {
      throw ApiError.badRequest("Cannot check out without an active check-in record for today");
    }

    if (record.checkOut) {
      throw ApiError.badRequest("Employee has already checked out today");
    }

    const now = new Date();
    const shift = record.shiftId ? await Shift.findById(record.shiftId) : null;
    const shiftStart = shift ? shift.startTime : "09:00";
    const shiftEnd = shift ? shift.endTime : "18:00";
    const grace = shift ? shift.graceMinutes : 15;

    const calc = AttendanceEngine.calculate({
      checkIn: record.checkIn,
      checkOut: now,
      shiftStartTime: shiftStart,
      shiftEndTime: shiftEnd,
      graceMinutes: grace,
    });

    record.checkOut = now;
    record.checkOutIp = ip;
    record.totalWorkMinutes = calc.totalMinutes;
    record.totalWorkHours = calc.totalHours;
    record.isEarlyDeparture = calc.isEarlyDeparture;
    record.earlyDepartureMinutes = calc.earlyDepartureMinutes;
    record.isOvertime = calc.isOvertime;
    record.overtimeMinutes = calc.overtimeMinutes;
    record.status = calc.status;

    await record.save();
    return record;
  }

  public static async getTodayStatus(empId: string, orgId: string): Promise<IAttendance | null> {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return Attendance.findOne({ employeeId: empId, organizationId: orgId, date: today }).populate("shiftId");
  }

  public static async getHistory(
    empId: string,
    orgId: string,
    month?: number,
    year?: number
  ): Promise<IAttendance[]> {
    const query: any = { employeeId: empId, organizationId: orgId };
    if (month && year) {
      const start = new Date(year, month - 1, 1);
      const end = new Date(year, month, 0, 23, 59, 59);
      query.date = { $gte: start, $lte: end };
    }
    return Attendance.find(query).populate("shiftId").sort({ date: -1 });
  }

  public static async getOrgAttendance(
    orgId: string,
    date: Date,
    departmentId?: string
  ): Promise<any[]> {
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);

    return Attendance.find({ organizationId: orgId, date: startOfDay })
      .populate({
        path: "employeeId",
        match: departmentId ? { departmentId } : {},
        populate: { path: "departmentId designationId" },
      })
      .populate("shiftId");
  }

  // Corrections
  public static async requestCorrection(data: Partial<IAttendanceCorrection>): Promise<IAttendanceCorrection> {
    return AttendanceCorrection.create(data);
  }

  public static async getCorrections(orgId: string, status?: string): Promise<IAttendanceCorrection[]> {
    const query: any = { organizationId: orgId };
    if (status) query.status = status;
    return AttendanceCorrection.find(query).populate("employeeId attendanceId reviewedBy").sort({ createdAt: -1 });
  }

  public static async reviewCorrection(
    id: string,
    status: "APPROVED" | "REJECTED",
    reviewerId: string,
    comment?: string
  ): Promise<IAttendanceCorrection> {
    const corr = await AttendanceCorrection.findById(id);
    if (!corr) throw ApiError.notFound("Correction request not found");

    corr.status = status;
    corr.reviewedBy = reviewerId as any;
    corr.reviewedAt = new Date();
    corr.reviewerComment = comment;
    await corr.save();

    if (status === "APPROVED" && corr.attendanceId) {
      await Attendance.findByIdAndUpdate(corr.attendanceId, {
        checkIn: corr.requestedCheckIn,
        checkOut: corr.requestedCheckOut,
        status: "PRESENT",
      });
    }

    return corr;
  }
}
`);

writeService("LeaveService.ts", `
import { LeaveType, ILeaveType, LeaveBalance, ILeaveBalance, LeaveRequest, ILeaveRequest, Employee } from "../models/index.js";
import { ApiError } from "../middleware/errorHandler.js";

export class LeaveService {
  public static async getLeaveTypes(orgId: string): Promise<ILeaveType[]> {
    return LeaveType.find({ organizationId: orgId, status: "ACTIVE" }).sort({ name: 1 });
  }

  public static async createLeaveType(data: Partial<ILeaveType>): Promise<ILeaveType> {
    return LeaveType.create(data);
  }

  public static async getBalances(empId: string, orgId: string, year = new Date().getFullYear()): Promise<ILeaveBalance[]> {
    return LeaveBalance.find({ employeeId: empId, organizationId: orgId, year }).populate("leaveTypeId");
  }

  public static async allocateInitialBalances(empId: string, orgId: string, year = new Date().getFullYear()): Promise<void> {
    const leaveTypes = await LeaveType.find({ organizationId: orgId, status: "ACTIVE" });
    for (const lt of leaveTypes) {
      const existing = await LeaveBalance.findOne({ employeeId: empId, leaveTypeId: lt._id, year });
      if (!existing) {
        await LeaveBalance.create({
          organizationId: orgId,
          employeeId: empId,
          leaveTypeId: lt._id,
          year,
          totalAllocated: lt.defaultDaysPerYear,
          usedDays: 0,
          pendingDays: 0,
          remainingDays: lt.defaultDaysPerYear,
        });
      }
    }
  }

  public static async applyLeave(data: {
    organizationId: string;
    employeeId: string;
    leaveTypeId: string;
    startDate: Date;
    endDate: Date;
    totalDays: number;
    reason: string;
    attachmentUrl?: string;
  }): Promise<ILeaveRequest> {
    const currentYear = new Date(data.startDate).getFullYear();
    const balance = await LeaveBalance.findOne({
      employeeId: data.employeeId,
      leaveTypeId: data.leaveTypeId,
      year: currentYear,
    });

    if (balance && balance.remainingDays < data.totalDays) {
      throw ApiError.badRequest(\`Insufficient leave balance. Remaining: \${balance.remainingDays} days, Requested: \${data.totalDays} days\`);
    }

    const leave = await LeaveRequest.create({
      ...data,
      status: "PENDING",
    });

    if (balance) {
      balance.pendingDays += data.totalDays;
      balance.remainingDays -= data.totalDays;
      await balance.save();
    }

    return leave;
  }

  public static async approveByManager(leaveId: string, managerId: string, comment?: string): Promise<ILeaveRequest> {
    const leave = await LeaveRequest.findById(leaveId);
    if (!leave) throw ApiError.notFound("Leave request not found");
    if (leave.status !== "PENDING") throw ApiError.badRequest("Leave is not pending manager approval");

    leave.status = "MANAGER_APPROVED";
    leave.managerId = managerId as any;
    leave.managerComment = comment;
    leave.managerActionAt = new Date();
    await leave.save();
    return leave;
  }

  public static async approveByHr(leaveId: string, hrId: string, comment?: string): Promise<ILeaveRequest> {
    const leave = await LeaveRequest.findById(leaveId);
    if (!leave) throw ApiError.notFound("Leave request not found");

    leave.status = "HR_APPROVED";
    leave.hrId = hrId as any;
    leave.hrComment = comment;
    leave.hrActionAt = new Date();
    await leave.save();

    // Deduct from balance permanently
    const currentYear = new Date(leave.startDate).getFullYear();
    const balance = await LeaveBalance.findOne({
      employeeId: leave.employeeId,
      leaveTypeId: leave.leaveTypeId,
      year: currentYear,
    });

    if (balance) {
      balance.pendingDays = Math.max(0, balance.pendingDays - leave.totalDays);
      balance.usedDays += leave.totalDays;
      await balance.save();
    }

    return leave;
  }

  public static async reject(leaveId: string, reviewerId: string, isHr: boolean, comment?: string): Promise<ILeaveRequest> {
    const leave = await LeaveRequest.findById(leaveId);
    if (!leave) throw ApiError.notFound("Leave request not found");

    leave.status = "REJECTED";
    if (isHr) {
      leave.hrId = reviewerId as any;
      leave.hrComment = comment;
      leave.hrActionAt = new Date();
    } else {
      leave.managerId = reviewerId as any;
      leave.managerComment = comment;
      leave.managerActionAt = new Date();
    }
    await leave.save();

    // Restore balance
    const currentYear = new Date(leave.startDate).getFullYear();
    const balance = await LeaveBalance.findOne({
      employeeId: leave.employeeId,
      leaveTypeId: leave.leaveTypeId,
      year: currentYear,
    });

    if (balance) {
      balance.pendingDays = Math.max(0, balance.pendingDays - leave.totalDays);
      balance.remainingDays += leave.totalDays;
      await balance.save();
    }

    return leave;
  }

  public static async getLeaveCalendar(orgId: string, month: number, year: number): Promise<ILeaveRequest[]> {
    const start = new Date(year, month - 1, 1);
    const end = new Date(year, month, 0, 23, 59, 59);

    return LeaveRequest.find({
      organizationId: orgId,
      status: { $in: ["MANAGER_APPROVED", "HR_APPROVED"] },
      $or: [
        { startDate: { $gte: start, $lte: end } },
        { endDate: { $gte: start, $lte: end } },
      ],
    }).populate("employeeId leaveTypeId");
  }
}
`);

writeService("ShiftService.ts", `
import { Shift, IShift, ShiftAssignment, IShiftAssignment, ShiftSwapRequest, IShiftSwapRequest } from "../models/index.js";
import { ApiError } from "../middleware/errorHandler.js";

export class ShiftService {
  public static async getShifts(orgId: string): Promise<IShift[]> {
    return Shift.find({ organizationId: orgId }).sort({ code: 1 });
  }

  public static async createShift(data: Partial<IShift>): Promise<IShift> {
    return Shift.create(data);
  }

  public static async getAssignments(orgId: string, filters: any): Promise<IShiftAssignment[]> {
    const query: any = { organizationId: orgId };
    if (filters.employeeId) query.employeeId = filters.employeeId;
    return ShiftAssignment.find(query).populate("employeeId shiftId").sort({ startDate: -1 });
  }

  public static async assignShift(data: Partial<IShiftAssignment>): Promise<IShiftAssignment> {
    return ShiftAssignment.create(data);
  }

  public static async requestSwap(data: Partial<IShiftSwapRequest>): Promise<IShiftSwapRequest> {
    return ShiftSwapRequest.create({ ...data, status: "PENDING_MANAGER" });
  }

  public static async getSwapRequests(orgId: string): Promise<IShiftSwapRequest[]> {
    return ShiftSwapRequest.find({ organizationId: orgId }).populate("requesterEmployeeId targetEmployeeId requesterShiftId targetShiftId");
  }

  public static async reviewSwap(id: string, status: "APPROVED" | "REJECTED", managerId: string): Promise<IShiftSwapRequest> {
    const swap = await ShiftSwapRequest.findById(id);
    if (!swap) throw ApiError.notFound("Swap request not found");
    swap.status = status;
    swap.managerId = managerId as any;
    await swap.save();
    return swap;
  }
}
`);

writeService("PayrollService.ts", `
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

      const payslipNo = \`PAY-\${cycle.year}-\${String(cycle.month).padStart(2, "0")}-\${emp.employeeCode}\`;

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

  public static async getEmployeePayslips(empId: string, orgId?: string): Promise<IPayslip[]> {
    const query: any = { employeeId: empId };
    if (orgId) query.organizationId = orgId;
    return Payslip.find(query).sort({ year: -1, month: -1 });
  }
}
`);
