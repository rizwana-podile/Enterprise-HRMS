import { writeController } from "./controller_writer.mjs";

writeController("HelpdeskController.ts", `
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
`);

writeController("AnnouncementController.ts", `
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
`);

writeController("CompanyPolicyController.ts", `
import { Request, Response, NextFunction } from "express";
import { CompanyPolicyService } from "../services/CompanyPolicyService.js";

export class CompanyPolicyController {
  public static async getPolicies(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const orgId = req.user!.organizationId!;
      const policies = await CompanyPolicyService.getPolicies(orgId);
      res.status(200).json({ success: true, data: policies });
    } catch (err) {
      next(err);
    }
  }

  public static async createPolicy(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const policy = await CompanyPolicyService.createPolicy({ ...req.body, organizationId: req.user?.organizationId });
      res.status(201).json({ success: true, data: policy });
    } catch (err) {
      next(err);
    }
  }

  public static async acknowledgePolicy(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const policy = await CompanyPolicyService.acknowledgePolicy(req.params.id, req.user!.employeeId!);
      res.status(200).json({ success: true, data: policy, message: "Policy acknowledged" });
    } catch (err) {
      next(err);
    }
  }
}
`);

writeController("NotificationController.ts", `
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
`);

writeController("AuditController.ts", `
import { Request, Response, NextFunction } from "express";
import { AuditService } from "../services/AuditService.js";

export class AuditController {
  public static async getLogs(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const orgId = req.user?.role === "SUPER_ADMIN" ? undefined : req.user?.organizationId;
      const filters = {
        module: req.query.module as string,
        action: req.query.action as string,
        userId: req.query.userId as string,
        page: req.query.page ? parseInt(req.query.page as string, 10) : 1,
        limit: req.query.limit ? parseInt(req.query.limit as string, 10) : 50,
      };
      const result = await AuditService.getLogs(orgId, filters);
      res.status(200).json({ success: true, ...result });
    } catch (err) {
      next(err);
    }
  }
}
`);

writeController("ReportController.ts", `
import { Request, Response, NextFunction } from "express";
import { ReportService } from "../services/ReportService.js";

export class ReportController {
  public static async getHeadcountSummary(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const orgId = req.user!.organizationId!;
      const data = await ReportService.getHeadcountSummary(orgId);
      res.status(200).json({ success: true, data });
    } catch (err) {
      next(err);
    }
  }

  public static async getPayrollReport(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const orgId = req.user!.organizationId!;
      const year = req.query.year ? parseInt(req.query.year as string, 10) : new Date().getFullYear();
      const data = await ReportService.getPayrollReport(orgId, year);
      res.status(200).json({ success: true, data });
    } catch (err) {
      next(err);
    }
  }
}
`);

writeController("DashboardController.ts", `
import { Request, Response, NextFunction } from "express";
import { DashboardService } from "../services/DashboardService.js";

export class DashboardController {
  public static async getMetrics(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const role = req.user!.role;
      const orgId = req.user?.organizationId;
      const empId = req.user?.employeeId;

      let metrics: any = {};
      if (role === "SUPER_ADMIN") {
        metrics = await DashboardService.getSuperAdminMetrics();
      } else if (role.includes("HR") || role === "ORG_ADMIN") {
        metrics = await DashboardService.getHrDashboard(orgId!);
      } else if (role.includes("MANAGER") || role === "TEAM_LEAD") {
        metrics = await DashboardService.getManagerDashboard(empId!, orgId!);
      } else if (role === "RECRUITER") {
        metrics = await DashboardService.getRecruiterDashboard(orgId!);
      } else if (role === "PAYROLL_ADMIN" || role === "FINANCE_MANAGER") {
        metrics = await DashboardService.getPayrollDashboard(orgId!);
      } else {
        metrics = await DashboardService.getEmployeeDashboard(empId!, orgId!);
      }

      res.status(200).json({ success: true, role, data: metrics });
    } catch (err) {
      next(err);
    }
  }
}
`);
