import { Employee, Attendance, LeaveRequest, Payslip, JobRequisition, Candidate, Asset, ExpenseClaim } from "../models/index.js";
import { CsvExporter } from "../utils/csvExporter.js";

export class ReportService {
  public static async getHeadcountSummary(orgId: string): Promise<any> {
    const totalEmployees = await Employee.countDocuments({ organizationId: orgId });
    const active = await Employee.countDocuments({ organizationId: orgId, employmentStatus: "ACTIVE" });
    const probation = await Employee.countDocuments({ organizationId: orgId, employmentStatus: "PROBATION" });
    const noticePeriod = await Employee.countDocuments({ organizationId: orgId, employmentStatus: "NOTICE_PERIOD" });
    const resigned = await Employee.countDocuments({ organizationId: orgId, employmentStatus: "RESIGNED" });
    const terminated = await Employee.countDocuments({ organizationId: orgId, employmentStatus: "TERMINATED" });

    // Department breakdown
    const deptBreakdown = await Employee.aggregate([
      { $match: { organizationId: orgId } },
      { $group: { _id: "$departmentId", count: { $sum: 1 } } },
      { $lookup: { from: "departments", localField: "_id", foreignField: "_id", as: "dept" } },
      { $unwind: { path: "$dept", preserveNullAndEmptyArrays: true } },
      { $project: { departmentName: { $ifNull: ["$dept.name", "Unassigned"] }, count: 1 } },
    ]);

    return {
      totalEmployees,
      active,
      probation,
      noticePeriod,
      turnover: resigned + terminated,
      turnoverRate: totalEmployees > 0 ? (((resigned + terminated) / totalEmployees) * 100).toFixed(1) : 0,
      deptBreakdown,
    };
  }

  public static async getPayrollReport(orgId: string, year = new Date().getFullYear()): Promise<any> {
    const payslips = await Payslip.aggregate([
      { $match: { organizationId: orgId, year } },
      {
        $group: {
          _id: "$month",
          totalGross: { $sum: "$grossSalary" },
          totalDeductions: { $sum: "$totalDeductions" },
          totalNet: { $sum: "$netSalary" },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);
    return payslips;
  }
}
