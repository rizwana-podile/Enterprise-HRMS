import { Request, Response, NextFunction } from "express";
import { EmployeeService } from "../services/EmployeeService.js";

export class EmployeeController {
  public static async getAll(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const orgId = (req.query.organizationId as string) || req.user?.organizationId;
      const filters = {
        departmentId: req.query.departmentId as string,
        employmentStatus: req.query.employmentStatus as string,
        employmentType: req.query.employmentType as string,
        search: req.query.search as string,
        page: req.query.page ? parseInt(req.query.page as string, 10) : 1,
        limit: req.query.limit ? parseInt(req.query.limit as string, 10) : 20,
      };
      const result = await EmployeeService.getAll(orgId!, filters);
      res.status(200).json({ success: true, ...result });
    } catch (err) {
      next(err);
    }
  }

  public static async getById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const emp = await EmployeeService.getById(req.params.id, req.user?.organizationId);
      res.status(200).json({ success: true, data: emp });
    } catch (err) {
      next(err);
    }
  }

  public static async getMe(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const empId = req.user?.employeeId;
      if (!empId) {
        res.status(200).json({ success: true, data: null });
        return;
      }
      const emp = await EmployeeService.getById(empId, req.user?.organizationId);
      res.status(200).json({ success: true, data: emp });
    } catch (err) {
      next(err);
    }
  }

  public static async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const emp = await EmployeeService.create({ ...req.body, organizationId: req.user?.organizationId });
      res.status(201).json({ success: true, data: emp });
    } catch (err) {
      next(err);
    }
  }

  public static async update(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const emp = await EmployeeService.update(req.params.id, req.body, req.user?.organizationId);
      res.status(200).json({ success: true, data: emp });
    } catch (err) {
      next(err);
    }
  }

  public static async deactivate(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const emp = await EmployeeService.deactivate(req.params.id, req.body.reason || "Administrative decision", req.user?.organizationId);
      res.status(200).json({ success: true, data: emp, message: "Employee deactivated successfully" });
    } catch (err) {
      next(err);
    }
  }

  public static async exportCsv(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const orgId = (req.query.organizationId as string) || req.user?.organizationId;
      const csv = await EmployeeService.exportCsv(orgId!);
      res.setHeader("Content-Type", "text/csv");
      res.setHeader("Content-Disposition", "attachment; filename=employees.csv");
      res.status(200).send(csv);
    } catch (err) {
      next(err);
    }
  }
}
