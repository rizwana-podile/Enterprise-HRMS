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
