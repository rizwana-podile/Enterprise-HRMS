import { writeService } from "./service_writer.mjs";

writeService("HelpdeskService.ts", `
import { HelpdeskTicket, IHelpdeskTicket } from "../models/index.js";
import { ApiError } from "../middleware/errorHandler.js";

export class HelpdeskService {
  public static async getTickets(orgId: string, filters: any): Promise<IHelpdeskTicket[]> {
    const query: any = { organizationId: orgId };
    if (filters.creatorEmployeeId) query.creatorEmployeeId = filters.creatorEmployeeId;
    if (filters.status) query.status = filters.status;
    if (filters.category) query.category = filters.category;
    if (filters.priority) query.priority = filters.priority;
    return HelpdeskTicket.find(query).populate("creatorEmployeeId assignedEmployeeId").sort({ createdAt: -1 });
  }

  public static async getTicketById(id: string, orgId?: string): Promise<IHelpdeskTicket> {
    const query: any = { _id: id };
    if (orgId) query.organizationId = orgId;
    const ticket = await HelpdeskTicket.findOne(query).populate("creatorEmployeeId assignedEmployeeId");
    if (!ticket) throw ApiError.notFound("Helpdesk ticket not found");
    return ticket;
  }

  public static async createTicket(data: Partial<IHelpdeskTicket>): Promise<IHelpdeskTicket> {
    const count = await HelpdeskTicket.countDocuments({ organizationId: data.organizationId });
    const ticketCode = \`TKT-\${new Date().getFullYear()}-\${String(count + 1).padStart(4, "0")}\`;
    return HelpdeskTicket.create({ ...data, ticketCode, status: "OPEN" });
  }

  public static async addMessage(
    ticketId: string,
    message: { senderId: string; senderName: string; senderRole: string; message: string; attachmentUrl?: string }
  ): Promise<IHelpdeskTicket> {
    const ticket = await HelpdeskTicket.findById(ticketId);
    if (!ticket) throw ApiError.notFound("Helpdesk ticket not found");
    ticket.messages.push({ ...message, senderId: message.senderId as any, timestamp: new Date() });
    if (ticket.status === "OPEN" && message.senderRole !== "EMPLOYEE") {
      ticket.status = "IN_PROGRESS";
    }
    await ticket.save();
    return ticket;
  }

  public static async resolveTicket(ticketId: string, resolutionNotes: string): Promise<IHelpdeskTicket> {
    const ticket = await HelpdeskTicket.findById(ticketId);
    if (!ticket) throw ApiError.notFound("Helpdesk ticket not found");
    ticket.status = "RESOLVED";
    ticket.resolutionNotes = resolutionNotes;
    ticket.resolvedAt = new Date();
    await ticket.save();
    return ticket;
  }
}
`);

writeService("AnnouncementService.ts", `
import { Announcement, IAnnouncement } from "../models/index.js";
import { ApiError } from "../middleware/errorHandler.js";

export class AnnouncementService {
  public static async getAnnouncements(orgId: string, departmentId?: string): Promise<IAnnouncement[]> {
    const query: any = {
      organizationId: orgId,
      $or: [
        { targetAudience: "ALL" },
        { targetDepartmentIds: departmentId },
      ],
    };
    return Announcement.find(query).populate("authorId").sort({ publishDate: -1 });
  }

  public static async createAnnouncement(data: Partial<IAnnouncement>): Promise<IAnnouncement> {
    return Announcement.create(data);
  }

  public static async markAsRead(announcementId: string, employeeId: string): Promise<void> {
    await Announcement.findByIdAndUpdate(announcementId, {
      $addToSet: { readReceipts: { employeeId, readAt: new Date() } },
    });
  }
}
`);

writeService("CompanyPolicyService.ts", `
import { CompanyPolicy, ICompanyPolicy } from "../models/index.js";
import { ApiError } from "../middleware/errorHandler.js";

export class CompanyPolicyService {
  public static async getPolicies(orgId: string): Promise<ICompanyPolicy[]> {
    return CompanyPolicy.find({ organizationId: orgId, status: "PUBLISHED" }).sort({ title: 1 });
  }

  public static async createPolicy(data: Partial<ICompanyPolicy>): Promise<ICompanyPolicy> {
    return CompanyPolicy.create(data);
  }

  public static async acknowledgePolicy(policyId: string, employeeId: string): Promise<ICompanyPolicy> {
    const policy = await CompanyPolicy.findById(policyId);
    if (!policy) throw ApiError.notFound("Policy not found");

    const alreadyAck = policy.acknowledgments.some(a => a.employeeId?.toString() === employeeId);
    if (!alreadyAck) {
      policy.acknowledgments.push({ employeeId: employeeId as any, acknowledgedAt: new Date() });
      await policy.save();
    }
    return policy;
  }
}
`);

writeService("NotificationService.ts", `
import { Notification, INotification } from "../models/index.js";

export class NotificationService {
  public static async getForUser(userId: string): Promise<INotification[]> {
    return Notification.find({ recipientUserId: userId }).sort({ createdAt: -1 }).limit(50);
  }

  public static async create(data: Partial<INotification>): Promise<INotification> {
    return Notification.create(data);
  }

  public static async markAsRead(id: string): Promise<void> {
    await Notification.findByIdAndUpdate(id, { $set: { isRead: true, readAt: new Date() } });
  }

  public static async markAllAsRead(userId: string): Promise<void> {
    await Notification.updateMany({ recipientUserId: userId, isRead: false }, { $set: { isRead: true, readAt: new Date() } });
  }
}
`);

writeService("AuditService.ts", `
import { AuditLog, IAuditLog } from "../models/index.js";

export class AuditService {
  public static async getLogs(
    orgId?: string,
    filters: { module?: string; action?: string; userId?: string; limit?: number; page?: number } = {}
  ): Promise<{ logs: IAuditLog[]; total: number }> {
    const query: any = {};
    if (orgId) query.organizationId = orgId;
    if (filters.module) query.module = filters.module;
    if (filters.action) query.action = filters.action;
    if (filters.userId) query.userId = filters.userId;

    const page = Math.max(1, filters.page || 1);
    const limit = Math.max(1, Math.min(100, filters.limit || 50));
    const skip = (page - 1) * limit;

    const [logs, total] = await Promise.all([
      AuditLog.find(query).sort({ timestamp: -1 }).skip(skip).limit(limit),
      AuditLog.countDocuments(query),
    ]);

    return { logs, total };
  }
}
`);

writeService("ReportService.ts", `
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
`);

writeService("DashboardService.ts", `
import { Employee, Department, Attendance, LeaveRequest, JobRequisition, Candidate, PayrollCycle, Payslip, HelpdeskTicket, Announcement, Asset } from "../models/index.js";

export class DashboardService {
  public static async getSuperAdminMetrics(): Promise<any> {
    const totalEmployees = await Employee.countDocuments();
    const activeEmployees = await Employee.countDocuments({ employmentStatus: "ACTIVE" });
    const totalTickets = await HelpdeskTicket.countDocuments();
    const openTickets = await HelpdeskTicket.countDocuments({ status: { $in: ["OPEN", "IN_PROGRESS"] } });

    return {
      totalEmployees,
      activeEmployees,
      totalTickets,
      openTickets,
      systemHealth: "OPTIMAL",
      databaseStatus: "CONNECTED",
      activeNodes: 1,
    };
  }

  public static async getHrDashboard(orgId: string): Promise<any> {
    const totalEmployees = await Employee.countDocuments({ organizationId: orgId });
    const activeEmployees = await Employee.countDocuments({ organizationId: orgId, employmentStatus: "ACTIVE" });
    const onLeaveToday = await Attendance.countDocuments({ organizationId: orgId, status: "ON_LEAVE" });
    const pendingLeaves = await LeaveRequest.countDocuments({ organizationId: orgId, status: "PENDING" });
    const openJobs = await JobRequisition.countDocuments({ organizationId: orgId, status: "PUBLISHED" });
    const totalCandidates = await Candidate.countDocuments({ organizationId: orgId });
    const pendingTickets = await HelpdeskTicket.countDocuments({ organizationId: orgId, status: "OPEN" });

    // Recent announcements
    const announcements = await Announcement.find({ organizationId: orgId }).sort({ publishDate: -1 }).limit(5);

    return {
      totalEmployees,
      activeEmployees,
      onLeaveToday,
      pendingLeaves,
      openJobs,
      totalCandidates,
      pendingTickets,
      announcements,
    };
  }

  public static async getManagerDashboard(empId: string, orgId: string): Promise<any> {
    const teamMembers = await Employee.find({ managerId: empId, organizationId: orgId }).populate("designationId departmentId");
    const teamIds = teamMembers.map(m => m._id);

    const pendingLeaves = await LeaveRequest.find({ employeeId: { $in: teamIds }, status: "PENDING" }).populate("employeeId leaveTypeId");

    return {
      teamCount: teamMembers.length,
      teamMembers,
      pendingLeaves,
    };
  }

  public static async getEmployeeDashboard(empId: string, orgId: string): Promise<any> {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const todayAttendance = await Attendance.findOne({ employeeId: empId, date: today }).populate("shiftId");
    const recentLeaves = await LeaveRequest.find({ employeeId: empId }).populate("leaveTypeId").sort({ createdAt: -1 }).limit(5);
    const recentPayslips = await Payslip.find({ employeeId: empId }).sort({ year: -1, month: -1 }).limit(3);
    const announcements = await Announcement.find({ organizationId: orgId }).sort({ publishDate: -1 }).limit(5);

    return {
      todayAttendance,
      recentLeaves,
      recentPayslips,
      announcements,
    };
  }

  public static async getRecruiterDashboard(orgId: string): Promise<any> {
    const openJobs = await JobRequisition.find({ organizationId: orgId, status: "PUBLISHED" }).populate("departmentId");
    const candidatesCount = await Candidate.countDocuments({ organizationId: orgId });
    const pipelineStages = await Candidate.aggregate([
      { $match: { organizationId: orgId } },
      { $group: { _id: "$stage", count: { $sum: 1 } } },
    ]);

    return {
      openJobs,
      candidatesCount,
      pipelineStages,
    };
  }

  public static async getPayrollDashboard(orgId: string): Promise<any> {
    const cycles = await PayrollCycle.find({ organizationId: orgId }).sort({ year: -1, month: -1 }).limit(6);
    const latestCycle = cycles[0] || null;

    return {
      latestCycle,
      recentCycles: cycles,
    };
  }
}
`);
