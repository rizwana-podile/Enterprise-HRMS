import { TrainingCourse, ITrainingCourse, TrainingEnrollment, ITrainingEnrollment } from "../models/index.js";
import { ApiError } from "../middleware/errorHandler.js";

const VALID_CATEGORIES = ["TECHNICAL", "LEADERSHIP", "COMPLIANCE", "SOFT_SKILLS", "SECURITY"];
const ALLOWED_ENROLLMENT_UPDATES = ["status", "progress", "completionDate", "score", "certificateUrl", "feedback"];

export class TrainingService {
  public static async getCourses(orgId: string): Promise<ITrainingCourse[]> {
    return TrainingCourse.find({ organizationId: orgId }).sort({ startDate: 1 });
  }

  public static async createCourse(data: any): Promise<ITrainingCourse> {
    if (!data || typeof data.title !== "string" || !data.title.trim()) {
      throw ApiError.badRequest("Course title is required");
    }
    const rawCat = typeof data.category === "string" ? data.category.trim().toUpperCase() : "";
    const category = VALID_CATEGORIES.includes(rawCat) ? rawCat : "TECHNICAL";
    const startDate = data.startDate ? new Date(data.startDate) : new Date();
    const endDate = data.endDate ? new Date(data.endDate) : new Date(startDate.getTime() + 14 * 86400000);
    if (Number.isNaN(startDate.getTime()) || Number.isNaN(endDate.getTime())) {
      throw ApiError.badRequest("Invalid course start or end date");
    }
    if (endDate < startDate) {
      throw ApiError.badRequest("Course endDate cannot be before startDate");
    }

    const payload = {
      ...data,
      title: data.title.trim(),
      code: data.code || `CRS-${Date.now().toString().slice(-6)}`,
      trainerName: data.trainerName || data.instructor || "Lead Instructor",
      category,
      description: data.description || data.title.trim(),
      startDate,
      endDate,
    };
    return TrainingCourse.create(payload);
  }

  public static async enrollEmployee(courseId: string, employeeId: string, orgId: string): Promise<ITrainingEnrollment> {
    const course = await TrainingCourse.findOne({ _id: courseId, organizationId: orgId });
    if (!course) throw ApiError.notFound("Training course not found");

    const existing = await TrainingEnrollment.findOne({ courseId, employeeId, organizationId: orgId });
    if (existing) throw ApiError.conflict("Employee is already enrolled in this training course");

    return TrainingEnrollment.create({
      organizationId: orgId,
      courseId,
      employeeId,
      enrolledDate: new Date(),
      status: "ENROLLED",
    });
  }

  public static async getEmployeeEnrollments(employeeId?: string, orgId?: string): Promise<ITrainingEnrollment[]> {
    const query: any = {};
    if (orgId) query.organizationId = orgId;
    if (employeeId) query.employeeId = employeeId;
    return TrainingEnrollment.find(query).populate("courseId employeeId");
  }

  public static async updateEnrollment(
    enrollmentId: string,
    data: any,
    orgId?: string
  ): Promise<ITrainingEnrollment> {
    const sanitized: Record<string, any> = {};
    for (const key of ALLOWED_ENROLLMENT_UPDATES) {
      if (Object.prototype.hasOwnProperty.call(data || {}, key) && data[key] !== undefined) {
        sanitized[key] = data[key];
      }
    }
    if (Object.keys(sanitized).length === 0) {
      throw ApiError.badRequest("No valid enrollment fields provided for update");
    }
    const query: any = { _id: enrollmentId };
    if (orgId) query.organizationId = orgId;
    const enr = await TrainingEnrollment.findOneAndUpdate(query, { $set: sanitized }, { new: true });
    if (!enr) throw ApiError.notFound("Enrollment record not found");
    return enr;
  }
}
