import { Request, Response, NextFunction } from "express";
import { OnboardingService } from "../services/OnboardingService.js";
import { Onboarding } from "../models/index.js";

export class OnboardingController {
  public static async getByOrg(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const orgId = (req.query.organizationId as string) || req.user?.organizationId;
      const list = await OnboardingService.getByOrg(orgId!);
      const formatted = list.map((ob: any) => {
        const obObj = ob.toObject ? ob.toObject() : ob;
        const tasks = (obObj.checklist || []).map((c: any) => ({
          ...c,
          status: c.isCompleted ? "COMPLETED" : "PENDING",
        }));
        return {
          ...obObj,
          tasks,
        };
      });
      res.status(200).json({ success: true, data: formatted });
    } catch (err) {
      next(err);
    }
  }

  public static async getByEmployeeId(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const empId = req.params.employeeId || req.user?.employeeId;
      const ob = await OnboardingService.getByEmployeeId(empId!, req.user?.organizationId);
      const obObj = (ob as any).toObject ? (ob as any).toObject() : ob;
      const tasks = (obObj.checklist || []).map((c: any) => ({
        ...c,
        status: c.isCompleted ? "COMPLETED" : "PENDING",
      }));
      res.status(200).json({ success: true, data: { ...obObj, tasks } });
    } catch (err) {
      next(err);
    }
  }

  public static async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const ob = await OnboardingService.create({ ...req.body, organizationId: req.user?.organizationId });
      res.status(201).json({ success: true, data: ob });
    } catch (err) {
      next(err);
    }
  }

  public static async initiate(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const orgId = req.user!.organizationId!;
      const { employeeId } = req.body;
      let ob: any = await Onboarding.findOne({ employeeId, organizationId: orgId });
      if (!ob) {
        const startDate = new Date();
        const targetCompletionDate = new Date();
        targetCompletionDate.setDate(targetCompletionDate.getDate() + 30);
        ob = await OnboardingService.create({
          organizationId: orgId as any,
          employeeId: employeeId as any,
          startDate,
          targetCompletionDate,
        });
      }
      res.status(201).json({ success: true, data: ob, message: "Onboarding initiated successfully" });
    } catch (err) {
      next(err);
    }
  }

  public static async toggleChecklistItem(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { onboardingId } = req.params;
      const itemId = req.params.itemId || req.params.taskId;
      const isCompleted = req.body.isCompleted !== undefined ? Boolean(req.body.isCompleted) : req.body.status === "COMPLETED";
      const ob = await OnboardingService.toggleChecklistItem(onboardingId, itemId, isCompleted, req.user?.employeeId);
      res.status(200).json({ success: true, data: ob });
    } catch (err) {
      next(err);
    }
  }
}
