import { Request, Response, NextFunction } from "express";
import { ShiftService } from "../services/ShiftService.js";

export class ShiftController {
  public static async getShifts(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const orgId = (req.query.organizationId as string) || req.user?.organizationId;
      const shifts = await ShiftService.getShifts(orgId!);
      res.status(200).json({ success: true, data: shifts });
    } catch (err) {
      next(err);
    }
  }

  public static async createShift(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const shift = await ShiftService.createShift({ ...req.body, organizationId: req.user?.organizationId });
      res.status(201).json({ success: true, data: shift });
    } catch (err) {
      next(err);
    }
  }

  public static async getAssignments(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const orgId = (req.query.organizationId as string) || req.user?.organizationId;
      const list = await ShiftService.getAssignments(orgId!, req.query);
      res.status(200).json({ success: true, data: list });
    } catch (err) {
      next(err);
    }
  }

  public static async assignShift(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const assignment = await ShiftService.assignShift({ ...req.body, organizationId: req.user?.organizationId });
      res.status(201).json({ success: true, data: assignment });
    } catch (err) {
      next(err);
    }
  }

  public static async requestSwap(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const swap = await ShiftService.requestSwap({
        ...req.body,
        requesterEmployeeId: req.user?.employeeId,
        organizationId: req.user?.organizationId,
      });
      res.status(201).json({ success: true, data: swap });
    } catch (err) {
      next(err);
    }
  }

  public static async getSwapRequests(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const swaps = await ShiftService.getSwapRequests(req.user!.organizationId!);
      res.status(200).json({ success: true, data: swaps });
    } catch (err) {
      next(err);
    }
  }

  public static async reviewSwap(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const swap = await ShiftService.reviewSwap(req.params.id, req.body.status, req.user!.employeeId!);
      res.status(200).json({ success: true, data: swap });
    } catch (err) {
      next(err);
    }
  }
}
