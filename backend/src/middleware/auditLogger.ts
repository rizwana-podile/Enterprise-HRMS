import { Request, Response, NextFunction } from "express";
import { AuditLog } from "../models/AuditLog.js";
import { Config, ModuleName } from "../config/index.js";

export function auditLogMiddleware(module: ModuleName, action: string, entityType: string) {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    if (!Config.audit.enabled) {
      return next();
    }

    const originalJson = res.json;
    res.json = function (body: any) {
      res.json = originalJson;

      // Only log successful mutating operations
      if (res.statusCode >= 200 && res.statusCode < 300 && ["POST", "PUT", "PATCH", "DELETE"].includes(req.method)) {
        const entityId = req.params.id || body?.data?._id || body?.data?.id || "N/A";
        const ipAddress = (req.headers["x-forwarded-for"] as string) || req.socket.remoteAddress || "127.0.0.1";

        AuditLog.create({
          organizationId: req.user?.organizationId,
          userId: req.user?.userId,
          userEmail: req.user?.email || "system",
          userRole: req.user?.role || "UNKNOWN",
          module,
          action,
          entity: entityType,
          entityId: String(entityId),
          timestamp: new Date(),
          ipAddress,
          userAgent: req.headers["user-agent"] || "",
          newValues: req.method !== "DELETE" ? req.body : undefined,
        }).catch(err => console.error("[AuditLogMiddleware] Failed to write audit log:", err));
      }

      return res.json(body);
    };

    next();
  };
}
