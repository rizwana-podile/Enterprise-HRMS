import { Request, Response, NextFunction } from "express";
import { DocumentService } from "../services/DocumentService.js";

export class DocumentController {
  public static async getDocuments(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const orgId = (req.query.organizationId as string) || req.user?.organizationId;
      const docs = await DocumentService.getDocuments(orgId!, req.query);
      res.status(200).json({ success: true, data: docs });
    } catch (err) {
      next(err);
    }
  }

  public static async createDocument(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const doc = await DocumentService.createDocument({
        ...req.body,
        employeeId: req.body.employeeId || req.user?.employeeId,
        organizationId: req.user?.organizationId,
      });
      res.status(201).json({ success: true, data: doc });
    } catch (err) {
      next(err);
    }
  }

  public static async verifyDocument(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const doc = await DocumentService.verifyDocument(req.params.id, req.user!.employeeId!);
      res.status(200).json({ success: true, data: doc });
    } catch (err) {
      next(err);
    }
  }

  public static async deleteDocument(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      await DocumentService.deleteDocument(req.params.id);
      res.status(200).json({ success: true, message: "Document deleted successfully" });
    } catch (err) {
      next(err);
    }
  }
}
