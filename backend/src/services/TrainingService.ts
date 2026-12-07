import { TrainingCourse, ITrainingCourse, TrainingEnrollment, ITrainingEnrollment } from "../models/index.js";
import { ApiError } from "../middleware/errorHandler.js";

export class TrainingService {
  public static async getCourses(orgId: string): Promise<ITrainingCourse[]> {
    return TrainingCourse.find({ organizationId: orgId }).sort({ startDate: 1 });
  }

  public static async createCourse(data: any): Promise<ITrainingCourse> {
    if (!data.code) {
      data.code = `CRS-${Date.now().toString().slice(-6)}`;
    }
    if (!data.trainerName) {
      data.trainerName = data.instructor || "Lead Instructor";
    }
    const validCats = ["TECHNICAL", "LEADERSHIP", "COMPLIANCE", "SOFT_SKILLS", "SECURITY"];
    if (!data.category || !validCats.includes(data.category.toUpperCase())) {
      data.category = "TECHNICAL";
    } else {
      data.category = data.category.toUpperCase();
    }
    if (!data.description) {
      data.description = data.title || "Training Course Description";
    }
    if (!data.startDate) {
      data.startDate = new Date();
    }
    if (!data.endDate) {
      data.endDate = new Date(Date.now() + 14 * 86400000);
    }
    return TrainingCourse.create(data);
  }

  public static async enrollEmployee(courseId: string, employeeId: string, orgId: string): Promise<ITrainingEnrollment> {
    const existing = await TrainingEnrollment.findOne({ courseId, employeeId });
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
    data: any
  ): Promise<ITrainingEnrollment> {
    const enr = await TrainingEnrollment.findByIdAndUpdate(enrollmentId, { $set: data }, { new: true });
    if (!enr) throw ApiError.notFound("Enrollment record not found");
    return enr;
  }
}
