import { Request, Response, NextFunction } from "express";
import { PerformanceService } from "../services/PerformanceService.js";
import { Employee } from "../models/index.js";

export class PerformanceController {
  public static async getCycles(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const orgId = (req.query.organizationId as string) || req.user?.organizationId;
      const cycles = await PerformanceService.getCycles(orgId!);
      res.status(200).json({ success: true, data: cycles });
    } catch (err) {
      next(err);
    }
  }

  public static async createCycle(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const cycle = await PerformanceService.createCycle({ ...req.body, organizationId: req.user?.organizationId });
      res.status(201).json({ success: true, data: cycle });
    } catch (err) {
      next(err);
    }
  }

  public static async getGoals(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      let empId = req.params.employeeId || req.user?.employeeId;
      if (!empId && req.user?.userId) {
        const emp = await Employee.findOne({ userId: req.user.userId });
        if (emp) empId = emp._id.toString();
      }
      const orgId = req.user!.organizationId!;
      const goals = await PerformanceService.getGoals(empId!, orgId, req.query.cycleId as string);
      res.status(200).json({ success: true, data: goals });
    } catch (err) {
      next(err);
    }
  }

  public static async createGoal(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      let empId = req.body.employeeId || req.user?.employeeId;
      if (!empId && req.user?.userId) {
        const emp = await Employee.findOne({ userId: req.user.userId });
        if (emp) empId = emp._id.toString();
      }
      const goal = await PerformanceService.createGoal({
        ...req.body,
        employeeId: empId,
        organizationId: req.user?.organizationId,
      });
      res.status(201).json({ success: true, data: goal });
    } catch (err) {
      next(err);
    }
  }

  public static async updateGoalProgress(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const progress = req.body.progressPercentage !== undefined ? req.body.progressPercentage : req.body.currentValue;
      const goal = await PerformanceService.updateGoalProgress(req.params.id, progress, req.body.status);
      res.status(200).json({ success: true, data: goal });
    } catch (err) {
      next(err);
    }
  }

  public static async getReviews(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      let empId = req.params.employeeId || req.user?.employeeId;
      if (!empId && req.user?.userId) {
        const emp = await Employee.findOne({ userId: req.user.userId });
        if (emp) empId = emp._id.toString();
      }
      const reviews = await PerformanceService.getReviews(empId!, req.user!.organizationId!);
      res.status(200).json({ success: true, data: reviews });
    } catch (err) {
      next(err);
    }
  }

  public static async submitReview(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const review = await PerformanceService.submitReview({
        ...req.body,
        reviewerId: req.user?.employeeId,
        organizationId: req.user?.organizationId,
      });
      res.status(201).json({ success: true, data: review });
    } catch (err) {
      next(err);
    }
  }
}
