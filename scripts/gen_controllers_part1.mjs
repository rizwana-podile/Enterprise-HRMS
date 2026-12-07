import { writeController } from "./controller_writer.mjs";

writeController("AuthController.ts", `
import { Request, Response, NextFunction } from "express";
import { AuthService } from "../services/AuthService.js";
import { ApiError } from "../middleware/errorHandler.js";

export class AuthController {
  public static async register(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { email, password, role, organizationId, employeeId } = req.body;
      if (!email || !password || !role) {
        throw ApiError.badRequest("Email, password, and role are required");
      }
      const result = await AuthService.register({ email, password, role, organizationId, employeeId });
      res.status(201).json({ success: true, data: result });
    } catch (err) {
      next(err);
    }
  }

  public static async login(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { email, password } = req.body;
      if (!email || !password) {
        throw ApiError.badRequest("Email and password are required");
      }
      const ip = req.ip || req.socket.remoteAddress;
      const ua = req.headers["user-agent"];
      const result = await AuthService.login(email, password, ip, ua);
      res.status(200).json({ success: true, data: result });
    } catch (err) {
      next(err);
    }
  }

  public static async refresh(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { refreshToken } = req.body;
      if (!refreshToken) {
        throw ApiError.badRequest("Refresh token is required");
      }
      const result = await AuthService.refresh(refreshToken);
      res.status(200).json({ success: true, data: result });
    } catch (err) {
      next(err);
    }
  }

  public static async me(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      res.status(200).json({ success: true, data: req.user });
    } catch (err) {
      next(err);
    }
  }

  public static async changePassword(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { currentPassword, newPassword } = req.body;
      if (!currentPassword || !newPassword) {
        throw ApiError.badRequest("Current password and new password are required");
      }
      await AuthService.changePassword(req.user!.userId, currentPassword, newPassword);
      res.status(200).json({ success: true, message: "Password updated successfully" });
    } catch (err) {
      next(err);
    }
  }

  public static async logout(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      res.status(200).json({ success: true, message: "Logged out successfully" });
    } catch (err) {
      next(err);
    }
  }
}
`);

writeController("OrganizationController.ts", `
import { Request, Response, NextFunction } from "express";
import { OrganizationService } from "../services/OrganizationService.js";

export class OrganizationController {
  public static async getAll(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const orgs = await OrganizationService.getAll();
      res.status(200).json({ success: true, data: orgs });
    } catch (err) {
      next(err);
    }
  }

  public static async getById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const org = await OrganizationService.getById(req.params.id);
      res.status(200).json({ success: true, data: org });
    } catch (err) {
      next(err);
    }
  }

  public static async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const org = await OrganizationService.create(req.body);
      res.status(201).json({ success: true, data: org });
    } catch (err) {
      next(err);
    }
  }

  public static async update(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const org = await OrganizationService.update(req.params.id, req.body);
      res.status(200).json({ success: true, data: org });
    } catch (err) {
      next(err);
    }
  }

  public static async getHierarchy(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const orgId = req.params.id || req.user?.organizationId;
      const hierarchy = await OrganizationService.getHierarchy(orgId!);
      res.status(200).json({ success: true, data: hierarchy });
    } catch (err) {
      next(err);
    }
  }
}
`);

writeController("BranchController.ts", `
import { Request, Response, NextFunction } from "express";
import { BranchService } from "../services/BranchService.js";

export class BranchController {
  public static async getByOrg(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const orgId = (req.query.organizationId as string) || req.user?.organizationId;
      const branches = await BranchService.getByOrg(orgId!);
      res.status(200).json({ success: true, data: branches });
    } catch (err) {
      next(err);
    }
  }

  public static async getById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const branch = await BranchService.getById(req.params.id, req.user?.organizationId);
      res.status(200).json({ success: true, data: branch });
    } catch (err) {
      next(err);
    }
  }

  public static async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const branch = await BranchService.create({ ...req.body, organizationId: req.user?.organizationId });
      res.status(201).json({ success: true, data: branch });
    } catch (err) {
      next(err);
    }
  }

  public static async update(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const branch = await BranchService.update(req.params.id, req.body, req.user?.organizationId);
      res.status(200).json({ success: true, data: branch });
    } catch (err) {
      next(err);
    }
  }

  public static async delete(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      await BranchService.delete(req.params.id, req.user?.organizationId);
      res.status(200).json({ success: true, message: "Branch deleted successfully" });
    } catch (err) {
      next(err);
    }
  }
}
`);

writeController("DepartmentController.ts", `
import { Request, Response, NextFunction } from "express";
import { DepartmentService } from "../services/DepartmentService.js";

export class DepartmentController {
  public static async getByOrg(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const orgId = (req.query.organizationId as string) || req.user?.organizationId;
      const depts = await DepartmentService.getByOrg(orgId!);
      res.status(200).json({ success: true, data: depts });
    } catch (err) {
      next(err);
    }
  }

  public static async getById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const dept = await DepartmentService.getById(req.params.id, req.user?.organizationId);
      res.status(200).json({ success: true, data: dept });
    } catch (err) {
      next(err);
    }
  }

  public static async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const dept = await DepartmentService.create({ ...req.body, organizationId: req.user?.organizationId });
      res.status(201).json({ success: true, data: dept });
    } catch (err) {
      next(err);
    }
  }

  public static async update(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const dept = await DepartmentService.update(req.params.id, req.body, req.user?.organizationId);
      res.status(200).json({ success: true, data: dept });
    } catch (err) {
      next(err);
    }
  }

  public static async delete(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      await DepartmentService.delete(req.params.id, req.user?.organizationId);
      res.status(200).json({ success: true, message: "Department deleted successfully" });
    } catch (err) {
      next(err);
    }
  }
}
`);

writeController("TeamController.ts", `
import { Request, Response, NextFunction } from "express";
import { TeamService } from "../services/TeamService.js";

export class TeamController {
  public static async getByOrg(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const orgId = (req.query.organizationId as string) || req.user?.organizationId;
      const teams = await TeamService.getByOrg(orgId!);
      res.status(200).json({ success: true, data: teams });
    } catch (err) {
      next(err);
    }
  }

  public static async getById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const team = await TeamService.getById(req.params.id, req.user?.organizationId);
      res.status(200).json({ success: true, data: team });
    } catch (err) {
      next(err);
    }
  }

  public static async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const team = await TeamService.create({ ...req.body, organizationId: req.user?.organizationId });
      res.status(201).json({ success: true, data: team });
    } catch (err) {
      next(err);
    }
  }

  public static async update(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const team = await TeamService.update(req.params.id, req.body, req.user?.organizationId);
      res.status(200).json({ success: true, data: team });
    } catch (err) {
      next(err);
    }
  }

  public static async delete(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      await TeamService.delete(req.params.id, req.user?.organizationId);
      res.status(200).json({ success: true, message: "Team deleted successfully" });
    } catch (err) {
      next(err);
    }
  }
}
`);

writeController("DesignationController.ts", `
import { Request, Response, NextFunction } from "express";
import { DesignationService } from "../services/DesignationService.js";

export class DesignationController {
  public static async getByOrg(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const orgId = (req.query.organizationId as string) || req.user?.organizationId;
      const desigs = await DesignationService.getByOrg(orgId!);
      res.status(200).json({ success: true, data: desigs });
    } catch (err) {
      next(err);
    }
  }

  public static async getById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const desig = await DesignationService.getById(req.params.id, req.user?.organizationId);
      res.status(200).json({ success: true, data: desig });
    } catch (err) {
      next(err);
    }
  }

  public static async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const desig = await DesignationService.create({ ...req.body, organizationId: req.user?.organizationId });
      res.status(201).json({ success: true, data: desig });
    } catch (err) {
      next(err);
    }
  }

  public static async update(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const desig = await DesignationService.update(req.params.id, req.body, req.user?.organizationId);
      res.status(200).json({ success: true, data: desig });
    } catch (err) {
      next(err);
    }
  }

  public static async delete(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      await DesignationService.delete(req.params.id, req.user?.organizationId);
      res.status(200).json({ success: true, message: "Designation deleted successfully" });
    } catch (err) {
      next(err);
    }
  }
}
`);

writeController("EmployeeController.ts", `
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
`);
