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
      totalEmployees: teamMembers.length,
      activeEmployees: teamMembers.filter(m => m.employmentStatus === "ACTIVE").length,
      teamCount: teamMembers.length,
      teamMembers,
      pendingLeaves: pendingLeaves.length,
      openJobs: 0,
    };
  }

  public static async getEmployeeDashboard(empId: string, orgId: string): Promise<any> {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const todayAttendance = await Attendance.findOne({ employeeId: empId, date: today }).populate("shiftId");
    const recentLeaves = await LeaveRequest.find({ employeeId: empId }).populate("leaveTypeId").sort({ createdAt: -1 }).limit(5);
    const recentPayslips = await Payslip.find({ employeeId: empId }).sort({ year: -1, month: -1 }).limit(3);
    const announcements = await Announcement.find({ organizationId: orgId }).sort({ publishDate: -1 }).limit(5);
    const pendingLeaves = await LeaveRequest.countDocuments({ employeeId: empId, status: "PENDING" });

    return {
      totalEmployees: 1,
      activeEmployees: 1,
      pendingLeaves,
      openJobs: 0,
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
