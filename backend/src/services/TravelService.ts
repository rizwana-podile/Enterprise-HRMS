import { TravelRequest, ITravelRequest } from "../models/index.js";
import { ApiError } from "../middleware/errorHandler.js";

export class TravelService {
  public static async getRequests(orgId: string, filters: any): Promise<ITravelRequest[]> {
    const query: any = { organizationId: orgId };
    if (filters.employeeId) query.employeeId = filters.employeeId;
    if (filters.status) query.status = filters.status;
    return TravelRequest.find(query).populate("employeeId managerId financeId").sort({ departureDate: -1 });
  }

  public static async createRequest(data: Partial<ITravelRequest>): Promise<ITravelRequest> {
    const count = await TravelRequest.countDocuments({ organizationId: data.organizationId });
    const requestCode = `TRV-${new Date().getFullYear()}-${String(count + 1).padStart(4, "0")}`;
    return TravelRequest.create({ ...data, requestCode, status: "SUBMITTED" });
  }

  public static async approveByManager(id: string, managerId: string, comments?: string): Promise<ITravelRequest> {
    const req = await TravelRequest.findById(id);
    if (!req) throw ApiError.notFound("Travel request not found");
    req.status = "MANAGER_APPROVED";
    req.managerId = managerId as any;
    req.managerComments = comments;
    await req.save();
    return req;
  }

  public static async approveByFinance(id: string, financeId: string, comments?: string): Promise<ITravelRequest> {
    const req = await TravelRequest.findById(id);
    if (!req) throw ApiError.notFound("Travel request not found");
    req.status = "FINANCE_APPROVED";
    req.financeId = financeId as any;
    req.financeComments = comments;
    await req.save();
    return req;
  }
}
