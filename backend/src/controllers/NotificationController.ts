import { Request, Response, NextFunction } from "express";
import { NotificationService } from "../services/NotificationService.js";

export class NotificationController {
  public static async getNotifications(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const list = await NotificationService.getForUser(req.user!.userId);
      res.status(200).json({ success: true, data: list });
    } catch (err) {
      next(err);
    }
  }

  public static async markAsRead(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      await NotificationService.markAsRead(req.params.id);
      res.status(200).json({ success: true, message: "Notification marked as read" });
    } catch (err) {
      next(err);
    }
  }

  public static async markAllAsRead(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      await NotificationService.markAllAsRead(req.user!.userId);
      res.status(200).json({ success: true, message: "All notifications marked as read" });
    } catch (err) {
      next(err);
    }
  }
}
