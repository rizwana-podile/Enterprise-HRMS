import { Request, Response, NextFunction } from "express";
import { ExpenseService } from "../services/ExpenseService.js";

export class ExpenseController {
  public static async getClaims(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const orgId = (req.query.organizationId as string) || req.user?.organizationId;
      const claims = await ExpenseService.getClaims(orgId!, req.query);
      res.status(200).json({ success: true, data: claims });
    } catch (err) {
      next(err);
    }
  }

  public static async createClaim(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const claim = await ExpenseService.createClaim({
        ...req.body,
        employeeId: req.user?.employeeId,
        organizationId: req.user?.organizationId,
      });
      res.status(201).json({ success: true, data: claim });
    } catch (err) {
      next(err);
    }
  }

  public static async approveManager(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const claim = await ExpenseService.approveByManager(req.params.id, req.user!.employeeId!, req.body.comments);
      res.status(200).json({ success: true, data: claim });
    } catch (err) {
      next(err);
    }
  }

  public static async approveFinance(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const claim = await ExpenseService.approveByFinance(req.params.id, req.user!.employeeId!, req.body.comments);
      res.status(200).json({ success: true, data: claim });
    } catch (err) {
      next(err);
    }
  }

  public static async markReimbursed(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const claim = await ExpenseService.markReimbursed(req.params.id);
      res.status(200).json({ success: true, data: claim });
    } catch (err) {
      next(err);
    }
  }

  public static async reject(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const claim = await ExpenseService.reject(req.params.id, req.body.reason || "Expense rejected");
      res.status(200).json({ success: true, data: claim });
    } catch (err) {
      next(err);
    }
  }
}
