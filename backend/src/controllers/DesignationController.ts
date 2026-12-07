import { Request, Response, NextFunction } from "express";
import { DesignationService } from "../services/DesignationService.js";

export class DesignationController {
  public static async getByOrg(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const orgId = (req.query.organizationId as string) || req.user?.organizationId;
      const desigs = await DesignationService.getByOrg(orgId!);
      res.status(200).json({ success: true, data: desigs });
    } catch (err) {
      next(err);
    }
  }

  public static async getById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const desig = await DesignationService.getById(req.params.id, req.user?.organizationId);
      res.status(200).json({ success: true, data: desig });
    } catch (err) {
      next(err);
    }
  }

  public static async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const desig = await DesignationService.create({ ...req.body, organizationId: req.user?.organizationId });
      res.status(201).json({ success: true, data: desig });
    } catch (err) {
      next(err);
    }
  }

  public static async update(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const desig = await DesignationService.update(req.params.id, req.body, req.user?.organizationId);
      res.status(200).json({ success: true, data: desig });
    } catch (err) {
      next(err);
    }
  }

  public static async delete(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      await DesignationService.delete(req.params.id, req.user?.organizationId);
      res.status(200).json({ success: true, message: "Designation deleted successfully" });
    } catch (err) {
      next(err);
    }
  }
}
