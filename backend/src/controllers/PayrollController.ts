import { Request, Response, NextFunction } from "express";
import { PayrollService } from "../services/PayrollService.js";

export class PayrollController {
  public static async getStructures(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const orgId = (req.query.organizationId as string) || req.user?.organizationId;
      const structures = await PayrollService.getStructures(orgId!);
      res.status(200).json({ success: true, data: structures });
    } catch (err) {
      next(err);
    }
  }

  public static async createStructure(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const structure = await PayrollService.createStructure({ ...req.body, organizationId: req.user?.organizationId });
      res.status(201).json({ success: true, data: structure });
    } catch (err) {
      next(err);
    }
  }

  public static async assignSalary(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const salary = await PayrollService.assignEmployeeSalary({ ...req.body, organizationId: req.user?.organizationId });
      res.status(200).json({ success: true, data: salary });
    } catch (err) {
      next(err);
    }
  }

  public static async getEmployeeSalary(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const empId = req.params.employeeId || req.user?.employeeId;
      const salary = await PayrollService.getEmployeeSalary(empId!, req.user?.organizationId);
      res.status(200).json({ success: true, data: salary });
    } catch (err) {
      next(err);
    }
  }

  public static async getCycles(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const orgId = (req.query.organizationId as string) || req.user?.organizationId;
      const cycles = await PayrollService.getCycles(orgId!);
      res.status(200).json({ success: true, data: cycles });
    } catch (err) {
      next(err);
    }
  }

  public static async createCycle(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const cycle = await PayrollService.createCycle({ ...req.body, organizationId: req.user?.organizationId });
      res.status(201).json({ success: true, data: cycle });
    } catch (err) {
      next(err);
    }
  }

  public static async calculateCycle(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const cycle = await PayrollService.calculateCycle(req.params.id, req.user!.organizationId!);
      res.status(200).json({ success: true, data: cycle });
    } catch (err) {
      next(err);
    }
  }

  public static async approveCycle(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const cycle = await PayrollService.approveCycle(req.params.id, req.user!.employeeId!);
      res.status(200).json({ success: true, data: cycle });
    } catch (err) {
      next(err);
    }
  }

  public static async processCycle(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const cycle = await PayrollService.processCycle(req.params.id, req.user!.employeeId!);
      res.status(200).json({ success: true, data: cycle });
    } catch (err) {
      next(err);
    }
  }

  public static async getPayslips(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const payslips = await PayrollService.getPayslips(req.params.cycleId);
      res.status(200).json({ success: true, data: payslips });
    } catch (err) {
      next(err);
    }
  }

  public static async getEmployeePayslips(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const empId = req.params.employeeId || req.user?.employeeId;
      const payslips = await PayrollService.getEmployeePayslips(empId!, req.user?.organizationId);
      res.status(200).json({ success: true, data: payslips });
    } catch (err) {
      next(err);
    }
  }

  public static async runBatch(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const orgId = req.user!.organizationId!;
      const month = req.body.month ? parseInt(req.body.month, 10) : new Date().getMonth() + 1;
      const year = req.body.year ? parseInt(req.body.year, 10) : new Date().getFullYear();
      const cycle = await PayrollService.runBatch(orgId, month, year);
      res.status(200).json({ success: true, data: cycle, message: "Payroll batch calculated successfully" });
    } catch (err) {
      next(err);
    }
  }

  public static async getAllPayslips(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const orgId = req.user!.organizationId!;
      const isPrivileged = ["SUPER_ADMIN", "ORG_ADMIN", "PAYROLL_ADMIN", "FINANCE_MANAGER", "HR_ADMIN"].includes(req.user?.role || "");
      if (isPrivileged) {
        const payslips = await PayrollService.getAllPayslips(
          orgId,
          req.query.month ? parseInt(req.query.month as string, 10) : undefined,
          req.query.year ? parseInt(req.query.year as string, 10) : undefined
        );
        res.status(200).json({ success: true, data: payslips });
      } else {
        const empId = req.user?.employeeId;
        const payslips = await PayrollService.getEmployeePayslips(empId!, orgId);
        res.status(200).json({ success: true, data: payslips });
      }
    } catch (err) {
      next(err);
    }
  }
}
