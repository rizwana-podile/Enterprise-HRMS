import { Request, Response, NextFunction } from "express";
import { OrganizationService } from "../services/OrganizationService.js";

export class OrganizationController {
  public static async getAll(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const orgs = await OrganizationService.getAll();
      res.status(200).json({ success: true, data: orgs });
    } catch (err) {
      next(err);
    }
  }

  public static async getById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const org = await OrganizationService.getById(req.params.id);
      res.status(200).json({ success: true, data: org });
    } catch (err) {
      next(err);
    }
  }

  public static async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const org = await OrganizationService.create(req.body);
      res.status(201).json({ success: true, data: org });
    } catch (err) {
      next(err);
    }
  }

  public static async update(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const org = await OrganizationService.update(req.params.id, req.body);
      res.status(200).json({ success: true, data: org });
    } catch (err) {
      next(err);
    }
  }

  public static async getHierarchy(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const orgId = req.params.id || req.user?.organizationId;
      const hierarchy = await OrganizationService.getHierarchy(orgId!);
      res.status(200).json({ success: true, data: hierarchy });
    } catch (err) {
      next(err);
    }
  }
}
