import { TravelRequest, ITravelRequest } from "../models/index.js";
import { ApiError } from "../middleware/errorHandler.js";

export class TravelService {
  public static async getRequests(orgId: string, filters: any = {}): Promise<ITravelRequest[]> {
    const query: any = { organizationId: orgId };
    if (filters?.employeeId) query.employeeId = filters.employeeId;
    if (filters?.status) query.status = filters.status;
    return TravelRequest.find(query).populate("employeeId managerId financeId").sort({ departureDate: -1 });
  }

  public static async createRequest(data: Partial<ITravelRequest>): Promise<ITravelRequest> {
    if (data.departureDate && data.returnDate) {
      const dep = new Date(data.departureDate);
      const ret = new Date(data.returnDate);
      if (Number.isNaN(dep.getTime()) || Number.isNaN(ret.getTime())) {
        throw ApiError.badRequest("Invalid travel dates");
      }
      if (ret < dep) {
        throw ApiError.badRequest("returnDate cannot be before departureDate");
      }
    }
    const count = await TravelRequest.countDocuments({ organizationId: data.organizationId });
    const requestCode = `TRV-${new Date().getFullYear()}-${String(count + 1).padStart(4, "0")}`;
    return TravelRequest.create({ ...data, requestCode, status: "SUBMITTED" });
  }

  public static async approveByManager(id: string, managerId: string, comments?: string, orgId?: string): Promise<ITravelRequest> {
    const query: any = { _id: id };
    if (orgId) query.organizationId = orgId;
    const req = await TravelRequest.findOne(query);
    if (!req) throw ApiError.notFound("Travel request not found");
    if (req.status !== "SUBMITTED") {
      throw ApiError.conflict(`Cannot apply manager approval when travel request status is ${req.status}`);
    }
    req.status = "MANAGER_APPROVED";
    req.managerId = managerId as any;
    req.managerComments = comments;
    await req.save();
    return req;
  }

  public static async approveByFinance(id: string, financeId: string, comments?: string, orgId?: string): Promise<ITravelRequest> {
    const query: any = { _id: id };
    if (orgId) query.organizationId = orgId;
    const req = await TravelRequest.findOne(query);
    if (!req) throw ApiError.notFound("Travel request not found");
    if (req.status !== "MANAGER_APPROVED") {
      throw ApiError.conflict("Finance approval requires prior manager approval");
    }
    req.status = "FINANCE_APPROVED";
    req.financeId = financeId as any;
    req.financeComments = comments;
    await req.save();
    return req;
  }
}
