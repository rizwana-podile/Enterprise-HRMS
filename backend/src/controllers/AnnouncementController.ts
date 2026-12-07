import { Request, Response, NextFunction } from "express";
import { AnnouncementService } from "../services/AnnouncementService.js";

export class AnnouncementController {
  public static async getAnnouncements(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const orgId = req.user!.organizationId!;
      const list = await AnnouncementService.getAnnouncements(orgId);
      res.status(200).json({ success: true, data: list });
    } catch (err) {
      next(err);
    }
  }

  public static async createAnnouncement(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const ann = await AnnouncementService.createAnnouncement({
        ...req.body,
        authorId: req.user?.employeeId,
        organizationId: req.user?.organizationId,
      });
      res.status(201).json({ success: true, data: ann });
    } catch (err) {
      next(err);
    }
  }

  public static async markAsRead(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      await AnnouncementService.markAsRead(req.params.id, req.user!.employeeId!);
      res.status(200).json({ success: true, message: "Marked as read" });
    } catch (err) {
      next(err);
    }
  }
}
