import { Request, Response, NextFunction } from "express";
import { AssetService } from "../services/AssetService.js";

export class AssetController {
  public static async getAssets(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const orgId = (req.query.organizationId as string) || req.user?.organizationId;
      const assets = await AssetService.getAssets(orgId!, req.query);
      res.status(200).json({ success: true, data: assets });
    } catch (err) {
      next(err);
    }
  }

  public static async getAssetById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const asset = await AssetService.getAssetById(req.params.id, req.user?.organizationId);
      res.status(200).json({ success: true, data: asset });
    } catch (err) {
      next(err);
    }
  }

  public static async createAsset(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const asset = await AssetService.createAsset({ ...req.body, organizationId: req.user?.organizationId });
      res.status(201).json({ success: true, data: asset });
    } catch (err) {
      next(err);
    }
  }

  public static async assignAsset(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const assignment = await AssetService.assignAsset(
        req.params.id,
        req.body.employeeId,
        req.user!.organizationId!,
        req.body.condition
      );
      res.status(200).json({ success: true, data: assignment });
    } catch (err) {
      next(err);
    }
  }

  public static async returnAsset(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const asset = await AssetService.returnAsset(req.params.id, req.body.condition, req.body.notes);
      res.status(200).json({ success: true, data: asset });
    } catch (err) {
      next(err);
    }
  }

  public static async getEmployeeAssets(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const empId = req.params.employeeId || req.user?.employeeId;
      const assets = await AssetService.getEmployeeAssets(empId!, req.user?.organizationId);
      res.status(200).json({ success: true, data: assets });
    } catch (err) {
      next(err);
    }
  }
}
