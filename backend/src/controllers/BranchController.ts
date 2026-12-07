import { Request, Response, NextFunction } from "express";
import { BranchService } from "../services/BranchService.js";

export class BranchController {
  public static async getByOrg(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const orgId = (req.query.organizationId as string) || req.user?.organizationId;
      const branches = await BranchService.getByOrg(orgId!);
      res.status(200).json({ success: true, data: branches });
    } catch (err) {
      next(err);
    }
  }

  public static async getById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const branch = await BranchService.getById(req.params.id, req.user?.organizationId);
      res.status(200).json({ success: true, data: branch });
    } catch (err) {
      next(err);
    }
  }

  public static async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const branch = await BranchService.create({ ...req.body, organizationId: req.user?.organizationId });
      res.status(201).json({ success: true, data: branch });
    } catch (err) {
      next(err);
    }
  }

  public static async update(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const branch = await BranchService.update(req.params.id, req.body, req.user?.organizationId);
      res.status(200).json({ success: true, data: branch });
    } catch (err) {
      next(err);
    }
  }

  public static async delete(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      await BranchService.delete(req.params.id, req.user?.organizationId);
      res.status(200).json({ success: true, message: "Branch deleted successfully" });
    } catch (err) {
      next(err);
    }
  }
}
