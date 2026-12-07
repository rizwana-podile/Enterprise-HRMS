import { Request, Response, NextFunction } from "express";
import { DepartmentService } from "../services/DepartmentService.js";

export class DepartmentController {
  public static async getByOrg(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const orgId = (req.query.organizationId as string) || req.user?.organizationId;
      const depts = await DepartmentService.getByOrg(orgId!);
      res.status(200).json({ success: true, data: depts });
    } catch (err) {
      next(err);
    }
  }

  public static async getById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const dept = await DepartmentService.getById(req.params.id, req.user?.organizationId);
      res.status(200).json({ success: true, data: dept });
    } catch (err) {
      next(err);
    }
  }

  public static async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const dept = await DepartmentService.create({ ...req.body, organizationId: req.user?.organizationId });
      res.status(201).json({ success: true, data: dept });
    } catch (err) {
      next(err);
    }
  }

  public static async update(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const dept = await DepartmentService.update(req.params.id, req.body, req.user?.organizationId);
      res.status(200).json({ success: true, data: dept });
    } catch (err) {
      next(err);
    }
  }

  public static async delete(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      await DepartmentService.delete(req.params.id, req.user?.organizationId);
      res.status(200).json({ success: true, message: "Department deleted successfully" });
    } catch (err) {
      next(err);
    }
  }
}
