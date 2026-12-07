import { Request, Response, NextFunction } from "express";
import { AttendanceService } from "../services/AttendanceService.js";
import { Employee, Organization } from "../models/index.js";

export class AttendanceController {
  private static async resolveEmployeeAndOrg(req: Request): Promise<{ empId: string; orgId: string }> {
    let empId = req.user?.employeeId;
    let orgId = req.user?.organizationId;

    if (!empId && req.user?.userId) {
      const emp = await Employee.findOne({ userId: req.user.userId });
      if (emp) {
        empId = emp._id.toString();
        if (!orgId) orgId = emp.organizationId.toString();
      }
    }

    if (!orgId) {
      const org = await Organization.findOne();
      if (org) orgId = org._id.toString();
    }

    return { empId: empId || "", orgId: orgId || "" };
  }

  public static async checkIn(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { empId, orgId } = await AttendanceController.resolveEmployeeAndOrg(req);
      const ip = req.ip || req.socket.remoteAddress;
      const record = await AttendanceService.checkIn(empId, orgId, ip, req.body.notes);
      res.status(200).json({ success: true, data: record, message: "Clock-in successful" });
    } catch (err) {
      next(err);
    }
  }

  public static async checkOut(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { empId, orgId } = await AttendanceController.resolveEmployeeAndOrg(req);
      const ip = req.ip || req.socket.remoteAddress;
      const record = await AttendanceService.checkOut(empId, orgId, ip);
      res.status(200).json({ success: true, data: record, message: "Clock-out successful" });
    } catch (err) {
      next(err);
    }
  }

  public static async getTodayStatus(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { empId, orgId } = await AttendanceController.resolveEmployeeAndOrg(req);
      const targetEmpId = req.params.employeeId || empId;
      const status = await AttendanceService.getTodayStatus(targetEmpId, orgId);
      res.status(200).json({ success: true, data: status });
    } catch (err) {
      next(err);
    }
  }

  public static async getHistory(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { empId, orgId } = await AttendanceController.resolveEmployeeAndOrg(req);
      const targetEmpId = req.params.employeeId || empId;
      const month = req.query.month ? parseInt(req.query.month as string, 10) : undefined;
      const year = req.query.year ? parseInt(req.query.year as string, 10) : undefined;
      const history = await AttendanceService.getHistory(targetEmpId, orgId, month, year);
      res.status(200).json({ success: true, data: history });
    } catch (err) {
      next(err);
    }
  }

  public static async getOrgAttendance(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const orgId = req.user!.organizationId!;
      const date = req.query.date ? new Date(req.query.date as string) : new Date();
      const departmentId = req.query.departmentId as string;
      const records = await AttendanceService.getOrgAttendance(orgId, date, departmentId);
      res.status(200).json({ success: true, data: records });
    } catch (err) {
      next(err);
    }
  }

  public static async requestCorrection(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const corr = await AttendanceService.requestCorrection({
        ...req.body,
        employeeId: req.user?.employeeId,
        organizationId: req.user?.organizationId,
      });
      res.status(201).json({ success: true, data: corr });
    } catch (err) {
      next(err);
    }
  }

  public static async getCorrections(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const list = await AttendanceService.getCorrections(req.user!.organizationId!, req.query.status as string);
      res.status(200).json({ success: true, data: list });
    } catch (err) {
      next(err);
    }
  }

  public static async reviewCorrection(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { status, comment } = req.body;
      const corr = await AttendanceService.reviewCorrection(req.params.id, status, req.user!.employeeId!, comment);
      res.status(200).json({ success: true, data: corr });
    } catch (err) {
      next(err);
    }
  }
}
