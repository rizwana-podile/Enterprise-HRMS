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
