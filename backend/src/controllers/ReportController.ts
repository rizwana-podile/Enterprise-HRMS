import { Request, Response, NextFunction } from "express";
import { ReportService } from "../services/ReportService.js";

export class ReportController {
  public static async getHeadcountSummary(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const orgId = req.user!.organizationId!;
      const data = await ReportService.getHeadcountSummary(orgId);
      res.status(200).json({ success: true, data });
    } catch (err) {
      next(err);
    }
  }

  public static async getPayrollReport(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const orgId = req.user!.organizationId!;
      const year = req.query.year ? parseInt(req.query.year as string, 10) : new Date().getFullYear();
      const data = await ReportService.getPayrollReport(orgId, year);
      res.status(200).json({ success: true, data });
    } catch (err) {
      next(err);
    }
  }
}
