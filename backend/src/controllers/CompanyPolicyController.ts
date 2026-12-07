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
