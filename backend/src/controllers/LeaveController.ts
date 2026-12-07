import { Request, Response, NextFunction } from "express";
import { LeaveService } from "../services/LeaveService.js";
import { Employee, LeaveType } from "../models/index.js";
import { ApiError } from "../middleware/errorHandler.js";

export class LeaveController {
  public static async getLeaveTypes(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const orgId = (req.query.organizationId as string) || req.user?.organizationId;
      const types = await LeaveService.getLeaveTypes(orgId!);
      res.status(200).json({ success: true, data: types });
    } catch (err) {
      next(err);
    }
  }

  public static async createLeaveType(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const lt = await LeaveService.createLeaveType({ ...req.body, organizationId: req.user?.organizationId });
      res.status(201).json({ success: true, data: lt });
    } catch (err) {
      next(err);
    }
  }

  public static async getBalances(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      let empId = req.params.employeeId || req.user?.employeeId;
      const orgId = req.user!.organizationId!;
      if (!empId && req.user?.userId) {
        const emp = await Employee.findOne({ userId: req.user.userId });
        if (emp) empId = emp._id.toString();
      }
      const year = req.query.year ? parseInt(req.query.year as string, 10) : new Date().getFullYear();
      const balances = await LeaveService.getBalances(empId!, orgId, year);
      res.status(200).json({ success: true, data: balances });
    } catch (err) {
      next(err);
    }
  }

  public static async getRequests(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const orgId = req.user!.organizationId!;
      const isPrivileged = ["SUPER_ADMIN", "ORG_ADMIN", "HR_ADMIN", "HR_MANAGER", "DEPARTMENT_MANAGER"].includes(req.user?.role || "");
      let employeeId = req.query.employeeId as string;
      if (!isPrivileged) {
        employeeId = req.user?.employeeId!;
        if (!employeeId && req.user?.userId) {
          const emp = await Employee.findOne({ userId: req.user.userId });
          if (emp) employeeId = emp._id.toString();
        }
      }
      const requests = await LeaveService.getRequests(orgId, {
        employeeId,
        status: req.query.status as string,
        year: req.query.year ? parseInt(req.query.year as string, 10) : undefined,
      });
      res.status(200).json({ success: true, data: requests });
    } catch (err) {
      next(err);
    }
  }

  public static async applyLeave(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      let employeeId = req.user?.employeeId;
      if (!employeeId && req.user?.userId) {
        const emp = await Employee.findOne({ userId: req.user.userId });
        if (emp) employeeId = emp._id.toString();
      }
      const orgId = req.user!.organizationId!;

      let leaveTypeId = req.body.leaveTypeId;
      if (!leaveTypeId) {
        const firstType = await LeaveType.findOne({ organizationId: orgId, status: "ACTIVE" });
        if (firstType) leaveTypeId = firstType._id.toString();
      }

      const leave = await LeaveService.applyLeave({
        ...req.body,
        leaveTypeId: leaveTypeId || "",
        employeeId: employeeId || "",
        organizationId: orgId,
      });
      res.status(201).json({ success: true, data: leave });
    } catch (err) {
      next(err);
    }
  }

  public static async approveByManager(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const comment = req.body.comment || req.body.comments || "Approved by manager";
      const reviewerId = req.user?.employeeId || req.user?.userId;
      const leave = await LeaveService.approveByManager(req.params.id, reviewerId!, comment);
      res.status(200).json({ success: true, data: leave });
    } catch (err) {
      next(err);
    }
  }

  public static async approveByHr(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const comment = req.body.comment || req.body.comments || "Approved by HR";
      const reviewerId = req.user?.employeeId || req.user?.userId;
      const leave = await LeaveService.approveByHr(req.params.id, reviewerId!, comment);
      res.status(200).json({ success: true, data: leave });
    } catch (err) {
      next(err);
    }
  }

  public static async reject(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const comment = req.body.comment || req.body.comments || "Declined";
      const isHr = Boolean(req.user?.role && req.user.role.includes("HR"));
      const reviewerId = req.user?.employeeId || req.user?.userId;
      const leave = await LeaveService.reject(req.params.id, reviewerId!, isHr, comment);
      res.status(200).json({ success: true, data: leave });
    } catch (err) {
      next(err);
    }
  }

  public static async getLeaveCalendar(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const orgId = req.user!.organizationId!;
      const month = req.query.month ? parseInt(req.query.month as string, 10) : new Date().getMonth() + 1;
      const year = req.query.year ? parseInt(req.query.year as string, 10) : new Date().getFullYear();
      const calendar = await LeaveService.getLeaveCalendar(orgId, month, year);
      res.status(200).json({ success: true, data: calendar });
    } catch (err) {
      next(err);
    }
  }
}
