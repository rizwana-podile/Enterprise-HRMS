import { writeController } from "./controller_writer.mjs";

writeController("PerformanceController.ts", `
import { Request, Response, NextFunction } from "express";
import { PerformanceService } from "../services/PerformanceService.js";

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
      const empId = req.params.employeeId || req.user?.employeeId;
      const orgId = req.user!.organizationId!;
      const goals = await PerformanceService.getGoals(empId!, orgId, req.query.cycleId as string);
      res.status(200).json({ success: true, data: goals });
    } catch (err) {
      next(err);
    }
  }

  public static async createGoal(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const goal = await PerformanceService.createGoal({
        ...req.body,
        employeeId: req.body.employeeId || req.user?.employeeId,
        organizationId: req.user?.organizationId,
      });
      res.status(201).json({ success: true, data: goal });
    } catch (err) {
      next(err);
    }
  }

  public static async updateGoalProgress(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const goal = await PerformanceService.updateGoalProgress(req.params.id, req.body.currentValue, req.body.status);
      res.status(200).json({ success: true, data: goal });
    } catch (err) {
      next(err);
    }
  }

  public static async getReviews(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const empId = req.params.employeeId || req.user?.employeeId;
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
`);

writeController("TrainingController.ts", `
import { Request, Response, NextFunction } from "express";
import { TrainingService } from "../services/TrainingService.js";

export class TrainingController {
  public static async getCourses(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const orgId = (req.query.organizationId as string) || req.user?.organizationId;
      const courses = await TrainingService.getCourses(orgId!);
      res.status(200).json({ success: true, data: courses });
    } catch (err) {
      next(err);
    }
  }

  public static async createCourse(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const course = await TrainingService.createCourse({ ...req.body, organizationId: req.user?.organizationId });
      res.status(201).json({ success: true, data: course });
    } catch (err) {
      next(err);
    }
  }

  public static async enrollEmployee(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const empId = req.body.employeeId || req.user?.employeeId;
      const enrollment = await TrainingService.enrollEmployee(req.params.courseId, empId!, req.user!.organizationId!);
      res.status(201).json({ success: true, data: enrollment });
    } catch (err) {
      next(err);
    }
  }

  public static async getEmployeeEnrollments(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const empId = req.params.employeeId || req.user?.employeeId;
      const enrollments = await TrainingService.getEmployeeEnrollments(empId!, req.user!.organizationId!);
      res.status(200).json({ success: true, data: enrollments });
    } catch (err) {
      next(err);
    }
  }

  public static async updateEnrollment(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const enrollment = await TrainingService.updateEnrollment(req.params.id, req.body);
      res.status(200).json({ success: true, data: enrollment });
    } catch (err) {
      next(err);
    }
  }
}
`);

writeController("AssetController.ts", `
import { Request, Response, NextFunction } from "express";
import { AssetService } from "../services/AssetService.js";

export class AssetController {
  public static async getAssets(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const orgId = (req.query.organizationId as string) || req.user?.organizationId;
      const assets = await AssetService.getAssets(orgId!, req.query);
      res.status(200).json({ success: true, data: assets });
    } catch (err) {
      next(err);
    }
  }

  public static async getAssetById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const asset = await AssetService.getAssetById(req.params.id, req.user?.organizationId);
      res.status(200).json({ success: true, data: asset });
    } catch (err) {
      next(err);
    }
  }

  public static async createAsset(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const asset = await AssetService.createAsset({ ...req.body, organizationId: req.user?.organizationId });
      res.status(201).json({ success: true, data: asset });
    } catch (err) {
      next(err);
    }
  }

  public static async assignAsset(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const assignment = await AssetService.assignAsset(
        req.params.id,
        req.body.employeeId,
        req.user!.organizationId!,
        req.body.condition
      );
      res.status(200).json({ success: true, data: assignment });
    } catch (err) {
      next(err);
    }
  }

  public static async returnAsset(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const asset = await AssetService.returnAsset(req.params.id, req.body.condition, req.body.notes);
      res.status(200).json({ success: true, data: asset });
    } catch (err) {
      next(err);
    }
  }

  public static async getEmployeeAssets(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const empId = req.params.employeeId || req.user?.employeeId;
      const assets = await AssetService.getEmployeeAssets(empId!, req.user?.organizationId);
      res.status(200).json({ success: true, data: assets });
    } catch (err) {
      next(err);
    }
  }
}
`);

writeController("ExpenseController.ts", `
import { Request, Response, NextFunction } from "express";
import { ExpenseService } from "../services/ExpenseService.js";

export class ExpenseController {
  public static async getClaims(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const orgId = (req.query.organizationId as string) || req.user?.organizationId;
      const claims = await ExpenseService.getClaims(orgId!, req.query);
      res.status(200).json({ success: true, data: claims });
    } catch (err) {
      next(err);
    }
  }

  public static async createClaim(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const claim = await ExpenseService.createClaim({
        ...req.body,
        employeeId: req.user?.employeeId,
        organizationId: req.user?.organizationId,
      });
      res.status(201).json({ success: true, data: claim });
    } catch (err) {
      next(err);
    }
  }

  public static async approveManager(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const claim = await ExpenseService.approveByManager(req.params.id, req.user!.employeeId!, req.body.comments);
      res.status(200).json({ success: true, data: claim });
    } catch (err) {
      next(err);
    }
  }

  public static async approveFinance(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const claim = await ExpenseService.approveByFinance(req.params.id, req.user!.employeeId!, req.body.comments);
      res.status(200).json({ success: true, data: claim });
    } catch (err) {
      next(err);
    }
  }

  public static async markReimbursed(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const claim = await ExpenseService.markReimbursed(req.params.id);
      res.status(200).json({ success: true, data: claim });
    } catch (err) {
      next(err);
    }
  }

  public static async reject(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const claim = await ExpenseService.reject(req.params.id, req.body.reason || "Expense rejected");
      res.status(200).json({ success: true, data: claim });
    } catch (err) {
      next(err);
    }
  }
}
`);

writeController("TravelController.ts", `
import { Request, Response, NextFunction } from "express";
import { TravelService } from "../services/TravelService.js";

export class TravelController {
  public static async getRequests(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const orgId = (req.query.organizationId as string) || req.user?.organizationId;
      const requests = await TravelService.getRequests(orgId!, req.query);
      res.status(200).json({ success: true, data: requests });
    } catch (err) {
      next(err);
    }
  }

  public static async createRequest(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const request = await TravelService.createRequest({
        ...req.body,
        employeeId: req.user?.employeeId,
        organizationId: req.user?.organizationId,
      });
      res.status(201).json({ success: true, data: request });
    } catch (err) {
      next(err);
    }
  }

  public static async approveManager(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const request = await TravelService.approveByManager(req.params.id, req.user!.employeeId!, req.body.comments);
      res.status(200).json({ success: true, data: request });
    } catch (err) {
      next(err);
    }
  }

  public static async approveFinance(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const request = await TravelService.approveByFinance(req.params.id, req.user!.employeeId!, req.body.comments);
      res.status(200).json({ success: true, data: request });
    } catch (err) {
      next(err);
    }
  }
}
`);

writeController("DocumentController.ts", `
import { Request, Response, NextFunction } from "express";
import { DocumentService } from "../services/DocumentService.js";

export class DocumentController {
  public static async getDocuments(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const orgId = (req.query.organizationId as string) || req.user?.organizationId;
      const docs = await DocumentService.getDocuments(orgId!, req.query);
      res.status(200).json({ success: true, data: docs });
    } catch (err) {
      next(err);
    }
  }

  public static async createDocument(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const doc = await DocumentService.createDocument({
        ...req.body,
        employeeId: req.body.employeeId || req.user?.employeeId,
        organizationId: req.user?.organizationId,
      });
      res.status(201).json({ success: true, data: doc });
    } catch (err) {
      next(err);
    }
  }

  public static async verifyDocument(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const doc = await DocumentService.verifyDocument(req.params.id, req.user!.employeeId!);
      res.status(200).json({ success: true, data: doc });
    } catch (err) {
      next(err);
    }
  }

  public static async deleteDocument(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      await DocumentService.deleteDocument(req.params.id);
      res.status(200).json({ success: true, message: "Document deleted successfully" });
    } catch (err) {
      next(err);
    }
  }
}
`);
