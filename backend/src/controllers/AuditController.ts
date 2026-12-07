import { Request, Response, NextFunction } from "express";
import { AuditService } from "../services/AuditService.js";

export class AuditController {
  public static async getLogs(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const orgId = req.user?.role === "SUPER_ADMIN" ? undefined : req.user?.organizationId;
      const filters = {
        module: req.query.module as string,
        action: req.query.action as string,
        userId: req.query.userId as string,
        page: req.query.page ? parseInt(req.query.page as string, 10) : 1,
        limit: req.query.limit ? parseInt(req.query.limit as string, 10) : 50,
      };
      const result = await AuditService.getLogs(orgId, filters);
      res.status(200).json({ success: true, ...result });
    } catch (err) {
      next(err);
    }
  }
}
