import { Request, Response, NextFunction } from "express";
import { HelpdeskService } from "../services/HelpdeskService.js";

export class HelpdeskController {
  public static async getTickets(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const orgId = (req.query.organizationId as string) || req.user?.organizationId;
      const tickets = await HelpdeskService.getTickets(orgId!, req.query);
      res.status(200).json({ success: true, data: tickets });
    } catch (err) {
      next(err);
    }
  }

  public static async getTicketById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const ticket = await HelpdeskService.getTicketById(req.params.id, req.user?.organizationId);
      res.status(200).json({ success: true, data: ticket });
    } catch (err) {
      next(err);
    }
  }

  public static async createTicket(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const ticket = await HelpdeskService.createTicket({
        ...req.body,
        creatorEmployeeId: req.user?.employeeId,
        organizationId: req.user?.organizationId,
      });
      res.status(201).json({ success: true, data: ticket });
    } catch (err) {
      next(err);
    }
  }

  public static async addMessage(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const ticket = await HelpdeskService.addMessage(req.params.id, {
        senderId: req.user!.userId,
        senderName: req.user!.email,
        senderRole: req.user!.role,
        message: req.body.message,
        attachmentUrl: req.body.attachmentUrl,
      });
      res.status(200).json({ success: true, data: ticket });
    } catch (err) {
      next(err);
    }
  }

  public static async resolveTicket(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const ticket = await HelpdeskService.resolveTicket(req.params.id, req.body.resolutionNotes || "Resolved");
      res.status(200).json({ success: true, data: ticket });
    } catch (err) {
      next(err);
    }
  }
}
