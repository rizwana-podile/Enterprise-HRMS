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
    totalDays?: number;
    reason: string;
    attachmentUrl?: string;
  }): Promise<ILeaveRequest> {
    if (!data.employeeId || !data.leaveTypeId) {
      throw ApiError.badRequest("employeeId and leaveTypeId are required");
    }
    if (typeof data.reason !== "string" || !data.reason.trim()) {
      throw ApiError.badRequest("Leave reason is required");
    }
    const start = new Date(data.startDate);
    const end = new Date(data.endDate);
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
      throw ApiError.badRequest("Valid startDate and endDate are required");
    }
    if (end.getTime() < start.getTime()) {
      throw ApiError.badRequest("endDate cannot be earlier than startDate");
    }
    const totalDays = data.totalDays && data.totalDays > 0
      ? data.totalDays
      : Math.max(1, Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1);

    const currentYear = start.getFullYear();

    let balance = await LeaveBalance.findOne({
      employeeId: data.employeeId,
      leaveTypeId: data.leaveTypeId,
      year: currentYear,
    });

    if (!balance) {
      await this.allocateInitialBalances(data.employeeId, data.organizationId, currentYear);
      balance = await LeaveBalance.findOne({
        employeeId: data.employeeId,
        leaveTypeId: data.leaveTypeId,
        year: currentYear,
      });
    }

    if (balance && balance.remainingDays < totalDays) {
      throw ApiError.badRequest(`Insufficient leave balance. Remaining: ${balance.remainingDays} days, Requested: ${totalDays} days`);
    }

    const leave = await LeaveRequest.create({
      ...data,
      totalDays,
      status: "PENDING",
    });

    if (balance) {
      balance.pendingDays += totalDays;
      balance.remainingDays -= totalDays;
      await balance.save();
    }

    return leave;
  }

  public static async approveByManager(leaveId: string, managerId: string, comment?: string): Promise<ILeaveRequest> {
    const leave = await LeaveRequest.findById(leaveId);
    if (!leave) throw ApiError.notFound("Leave request not found");
    if (leave.status !== "PENDING") throw ApiError.badRequest("Leave is not pending manager approval");

    leave.status = "APPROVED";
    leave.managerId = managerId as any;
    leave.managerComment = comment;
    leave.managerActionAt = new Date();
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

  public static async approveByHr(leaveId: string, hrId: string, comment?: string): Promise<ILeaveRequest> {
    const leave = await LeaveRequest.findById(leaveId);
    if (!leave) throw ApiError.notFound("Leave request not found");
    if (!["PENDING", "MANAGER_APPROVED"].includes(leave.status)) {
      throw ApiError.badRequest(`Cannot approve leave request from status '${leave.status}'`);
    }

    leave.status = "APPROVED";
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
    if (!["PENDING", "MANAGER_APPROVED"].includes(leave.status)) {
      throw ApiError.badRequest(`Cannot reject leave request from status '${leave.status}'`);
    }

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
      status: { $in: ["MANAGER_APPROVED", "HR_APPROVED", "APPROVED"] },
      $or: [
        { startDate: { $gte: start, $lte: end } },
        { endDate: { $gte: start, $lte: end } },
      ],
    }).populate("employeeId leaveTypeId");
  }

  public static async getRequests(
    orgId: string,
    filters: { employeeId?: string; status?: string; year?: number }
  ): Promise<ILeaveRequest[]> {
    const query: any = { organizationId: orgId };
    if (filters.employeeId) query.employeeId = filters.employeeId;
    if (filters.status) query.status = filters.status;
    if (filters.year) {
      const start = new Date(filters.year, 0, 1);
      const end = new Date(filters.year, 11, 31, 23, 59, 59);
      query.startDate = { $gte: start, $lte: end };
    }
    return LeaveRequest.find(query).populate("employeeId leaveTypeId managerId hrId").sort({ createdAt: -1 });
  }
}
