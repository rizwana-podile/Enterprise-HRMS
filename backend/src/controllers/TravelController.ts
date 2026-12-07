import { Request, Response, NextFunction } from "express";
import { TravelService } from "../services/TravelService.js";

export class TravelController {
  public static async getRequests(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const orgId = (req.query.organizationId as string) || req.user?.organizationId;
      const requests = await TravelService.getRequests(orgId!, req.query);
      res.status(200).json({ success: true, data: requests });
    } catch (err) {
      next(err);
    }
  }

  public static async createRequest(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const request = await TravelService.createRequest({
        ...req.body,
        employeeId: req.user?.employeeId,
        organizationId: req.user?.organizationId,
      });
      res.status(201).json({ success: true, data: request });
    } catch (err) {
      next(err);
    }
  }

  public static async approveManager(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const request = await TravelService.approveByManager(req.params.id, req.user!.employeeId!, req.body.comments);
      res.status(200).json({ success: true, data: request });
    } catch (err) {
      next(err);
    }
  }

  public static async approveFinance(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const request = await TravelService.approveByFinance(req.params.id, req.user!.employeeId!, req.body.comments);
      res.status(200).json({ success: true, data: request });
    } catch (err) {
      next(err);
    }
  }
}
