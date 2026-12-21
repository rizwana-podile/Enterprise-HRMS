import { AuditLog, IAuditLog } from "../models/index.js";
import { ApiError } from "../middleware/errorHandler.js";

export class AuditService {
  public static async getLogs(
    orgId?: string,
    filters: {
      module?: string;
      action?: string;
      userId?: string;
      startDate?: string | Date;
      endDate?: string | Date;
      limit?: number;
      page?: number;
    } = {}
  ): Promise<{ logs: IAuditLog[]; total: number; page: number; limit: number }> {
    const query: any = {};
    if (orgId) query.organizationId = orgId;
    if (filters.module) query.module = filters.module;
    if (filters.action) query.action = filters.action;
    if (filters.userId) query.userId = filters.userId;

    if (filters.startDate || filters.endDate) {
      const range: any = {};
      let startObj: Date | null = null;
      let endObj: Date | null = null;
      if (filters.startDate) {
        startObj = new Date(filters.startDate);
        if (Number.isNaN(startObj.getTime())) throw ApiError.badRequest("Invalid startDate");
        range.$gte = startObj;
      }
      if (filters.endDate) {
        endObj = new Date(filters.endDate);
        if (Number.isNaN(endObj.getTime())) throw ApiError.badRequest("Invalid endDate");
        range.$lte = endObj;
      }
      if (startObj && endObj && startObj > endObj) {
        throw ApiError.badRequest("startDate cannot be after endDate");
      }
      query.timestamp = range;
    }

    const rawPage = Number(filters.page);
    const rawLimit = Number(filters.limit);
    const page = Number.isFinite(rawPage) && rawPage >= 1 ? Math.floor(rawPage) : 1;
    const limit = Number.isFinite(rawLimit) && rawLimit >= 1 ? Math.min(100, Math.floor(rawLimit)) : 50;
    const skip = (page - 1) * limit;

    const [logs, total] = await Promise.all([
      AuditLog.find(query).sort({ timestamp: -1 }).skip(skip).limit(limit),
      AuditLog.countDocuments(query),
    ]);

    return { logs, total, page, limit };
  }
}
