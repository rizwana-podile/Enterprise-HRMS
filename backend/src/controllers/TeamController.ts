import { Request, Response, NextFunction } from "express";
import { TeamService } from "../services/TeamService.js";

export class TeamController {
  public static async getByOrg(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const orgId = (req.query.organizationId as string) || req.user?.organizationId;
      const teams = await TeamService.getByOrg(orgId!);
      res.status(200).json({ success: true, data: teams });
    } catch (err) {
      next(err);
    }
  }

  public static async getById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const team = await TeamService.getById(req.params.id, req.user?.organizationId);
      res.status(200).json({ success: true, data: team });
    } catch (err) {
      next(err);
    }
  }

  public static async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const team = await TeamService.create({ ...req.body, organizationId: req.user?.organizationId });
      res.status(201).json({ success: true, data: team });
    } catch (err) {
      next(err);
    }
  }

  public static async update(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const team = await TeamService.update(req.params.id, req.body, req.user?.organizationId);
      res.status(200).json({ success: true, data: team });
    } catch (err) {
      next(err);
    }
  }

  public static async delete(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      await TeamService.delete(req.params.id, req.user?.organizationId);
      res.status(200).json({ success: true, message: "Team deleted successfully" });
    } catch (err) {
      next(err);
    }
  }
}
