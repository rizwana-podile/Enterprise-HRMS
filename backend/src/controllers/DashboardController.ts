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
