import { Request, Response, NextFunction } from "express";
import { TrainingService } from "../services/TrainingService.js";
import { Employee } from "../models/index.js";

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
      const courseId = req.params.courseId || req.body.courseId;
      let empId = req.body.employeeId || req.user?.employeeId;
      if (!empId && req.user?.userId) {
        const emp = await Employee.findOne({ userId: req.user.userId });
        if (emp) empId = emp._id.toString();
      }
      const orgId = req.user!.organizationId!;
      const enrollment = await TrainingService.enrollEmployee(courseId, empId!, orgId);
      res.status(201).json({ success: true, data: enrollment });
    } catch (err) {
      next(err);
    }
  }

  public static async getEmployeeEnrollments(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      let empId = req.params.employeeId || req.user?.employeeId;
      if (!empId && req.user?.userId) {
        const emp = await Employee.findOne({ userId: req.user.userId });
        if (emp) empId = emp._id.toString();
      }
      const orgId = req.user!.organizationId!;
      const isPrivileged = ["SUPER_ADMIN", "ORG_ADMIN", "HR_ADMIN", "HR_MANAGER"].includes(req.user?.role || "");
      const targetEmpId = isPrivileged && !req.params.employeeId ? undefined : empId;
      const enrollments = await TrainingService.getEmployeeEnrollments(targetEmpId, orgId);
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
