import { Request, Response, NextFunction } from "express";
import { AuditLog } from "../models/AuditLog.js";
import { Config, ModuleName } from "../config/index.js";

const SENSITIVE_AUDIT_KEYS = /password|passwd|secret|token|authorization|apikey|api_key|pan|aadhaar|bankaccount|ssn/i;

export function redactSensitiveFields(value: unknown, depth = 0): unknown {
  if (value === null || value === undefined || typeof value !== "object") return value;
  if (depth >= 4) return "[Truncated]";
  if (Array.isArray(value)) return value.slice(0, 50).map((v) => redactSensitiveFields(v, depth + 1));
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
    out[k] = SENSITIVE_AUDIT_KEYS.test(k) ? "[REDACTED]" : redactSensitiveFields(v, depth + 1);
  }
  return out;
}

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
        const rawFwd = req.headers["x-forwarded-for"];
        const ipAddress = (typeof rawFwd === "string" && rawFwd.trim() ? rawFwd.split(",")[0].trim() : req.socket?.remoteAddress || "127.0.0.1").slice(0, 64);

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
          newValues: req.method !== "DELETE" ? redactSensitiveFields(req.body) : undefined,
        }).catch(err => console.error("[AuditLogMiddleware] Failed to write audit log:", err));
      }

      return res.json(body);
    };

    next();
  };
}
