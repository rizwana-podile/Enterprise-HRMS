import { writeService } from "./service_writer.mjs";

writeService("PerformanceService.ts", `
import { PerformanceCycle, IPerformanceCycle, Goal, IGoal, AppraisalReview, IAppraisalReview } from "../models/index.js";
import { ApiError } from "../middleware/errorHandler.js";

export class PerformanceService {
  // Cycles
  public static async getCycles(orgId: string): Promise<IPerformanceCycle[]> {
    return PerformanceCycle.find({ organizationId: orgId }).sort({ year: -1 });
  }

  public static async createCycle(data: Partial<IPerformanceCycle>): Promise<IPerformanceCycle> {
    return PerformanceCycle.create(data);
  }

  // Goals
  public static async getGoals(empId: string, orgId: string, cycleId?: string): Promise<IGoal[]> {
    const query: any = { employeeId: empId, organizationId: orgId };
    if (cycleId) query.performanceCycleId = cycleId;
    return Goal.find(query).sort({ dueDate: 1 });
  }

  public static async createGoal(data: Partial<IGoal>): Promise<IGoal> {
    return Goal.create(data);
  }

  public static async updateGoalProgress(goalId: string, currentValue: number, status?: string): Promise<IGoal> {
    const goal = await Goal.findById(goalId);
    if (!goal) throw ApiError.notFound("Goal not found");

    goal.currentValue = currentValue;
    if (status) {
      goal.status = status as any;
    } else if (currentValue >= goal.targetValue) {
      goal.status = "ACHIEVED";
    } else if (currentValue > 0) {
      goal.status = "IN_PROGRESS";
    }
    await goal.save();
    return goal;
  }

  // Reviews
  public static async getReviews(empId: string, orgId: string): Promise<IAppraisalReview[]> {
    return AppraisalReview.find({ employeeId: empId, organizationId: orgId })
      .populate("reviewerId performanceCycleId")
      .sort({ createdAt: -1 });
  }

  public static async submitReview(data: Partial<IAppraisalReview>): Promise<IAppraisalReview> {
    return AppraisalReview.create({
      ...data,
      status: "SUBMITTED",
      submittedAt: new Date(),
    });
  }
}
`);

writeService("TrainingService.ts", `
import { TrainingCourse, ITrainingCourse, TrainingEnrollment, ITrainingEnrollment } from "../models/index.js";
import { ApiError } from "../middleware/errorHandler.js";

export class TrainingService {
  public static async getCourses(orgId: string): Promise<ITrainingCourse[]> {
    return TrainingCourse.find({ organizationId: orgId }).sort({ startDate: 1 });
  }

  public static async createCourse(data: Partial<ITrainingCourse>): Promise<ITrainingCourse> {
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

  public static async getEmployeeEnrollments(employeeId: string, orgId: string): Promise<ITrainingEnrollment[]> {
    return TrainingEnrollment.find({ employeeId, organizationId: orgId }).populate("courseId");
  }

  public static async updateEnrollment(
    enrollmentId: string,
    data: { attendancePercentage?: number; score?: number; status?: string; certificateUrl?: string }
  ): Promise<ITrainingEnrollment> {
    const enr = await TrainingEnrollment.findByIdAndUpdate(enrollmentId, { $set: data }, { new: true });
    if (!enr) throw ApiError.notFound("Enrollment record not found");
    return enr;
  }
}
`);

writeService("AssetService.ts", `
import { Asset, IAsset, AssetAssignment, IAssetAssignment, Employee } from "../models/index.js";
import { ApiError } from "../middleware/errorHandler.js";

export class AssetService {
  public static async getAssets(orgId: string, filters: any): Promise<IAsset[]> {
    const query: any = { organizationId: orgId };
    if (filters.status) query.status = filters.status;
    if (filters.category) query.category = filters.category;
    return Asset.find(query).populate("currentEmployeeId").sort({ assetCode: 1 });
  }

  public static async getAssetById(id: string, orgId?: string): Promise<IAsset> {
    const query: any = { _id: id };
    if (orgId) query.organizationId = orgId;
    const asset = await Asset.findOne(query).populate("currentEmployeeId");
    if (!asset) throw ApiError.notFound("Asset not found");
    return asset;
  }

  public static async createAsset(data: Partial<IAsset>): Promise<IAsset> {
    return Asset.create(data);
  }

  public static async assignAsset(assetId: string, employeeId: string, orgId: string, condition = "NEW"): Promise<IAssetAssignment> {
    const asset = await Asset.findOne({ _id: assetId, organizationId: orgId });
    if (!asset) throw ApiError.notFound("Asset not found");
    if (asset.status === "ASSIGNED") throw ApiError.badRequest("Asset is already assigned");

    asset.status = "ASSIGNED";
    asset.currentEmployeeId = employeeId as any;
    await asset.save();

    return AssetAssignment.create({
      organizationId: orgId,
      assetId,
      employeeId,
      assignedDate: new Date(),
      assignedCondition: condition,
      status: "ACTIVE",
    });
  }

  public static async returnAsset(assetId: string, returnCondition = "GOOD", notes?: string): Promise<IAsset> {
    const asset = await Asset.findById(assetId);
    if (!asset) throw ApiError.notFound("Asset not found");

    asset.status = "AVAILABLE";
    asset.currentEmployeeId = undefined;
    await asset.save();

    await AssetAssignment.findOneAndUpdate(
      { assetId, status: "ACTIVE" },
      { $set: { status: "RETURNED", returnDate: new Date(), returnCondition, notes } }
    );

    return asset;
  }

  public static async getEmployeeAssets(empId: string, orgId?: string): Promise<IAsset[]> {
    const query: any = { currentEmployeeId: empId };
    if (orgId) query.organizationId = orgId;
    return Asset.find(query);
  }
}
`);

writeService("ExpenseService.ts", `
import { ExpenseClaim, IExpenseClaim } from "../models/index.js";
import { ApiError } from "../middleware/errorHandler.js";

export class ExpenseService {
  public static async getClaims(orgId: string, filters: any): Promise<IExpenseClaim[]> {
    const query: any = { organizationId: orgId };
    if (filters.employeeId) query.employeeId = filters.employeeId;
    if (filters.status) query.status = filters.status;
    return ExpenseClaim.find(query).populate("employeeId managerId financeId").sort({ expenseDate: -1 });
  }

  public static async createClaim(data: Partial<IExpenseClaim>): Promise<IExpenseClaim> {
    const count = await ExpenseClaim.countDocuments({ organizationId: data.organizationId });
    const claimCode = \`EXP-\${new Date().getFullYear()}-\${String(count + 1).padStart(4, "0")}\`;
    return ExpenseClaim.create({ ...data, claimCode, status: "SUBMITTED" });
  }

  public static async approveByManager(claimId: string, managerId: string, comments?: string): Promise<IExpenseClaim> {
    const claim = await ExpenseClaim.findById(claimId);
    if (!claim) throw ApiError.notFound("Expense claim not found");
    claim.status = "MANAGER_APPROVED";
    claim.managerId = managerId as any;
    claim.managerApprovedAt = new Date();
    claim.managerComments = comments;
    await claim.save();
    return claim;
  }

  public static async approveByFinance(claimId: string, financeId: string, comments?: string): Promise<IExpenseClaim> {
    const claim = await ExpenseClaim.findById(claimId);
    if (!claim) throw ApiError.notFound("Expense claim not found");
    claim.status = "FINANCE_APPROVED";
    claim.financeId = financeId as any;
    claim.financeApprovedAt = new Date();
    claim.financeComments = comments;
    await claim.save();
    return claim;
  }

  public static async markReimbursed(claimId: string): Promise<IExpenseClaim> {
    const claim = await ExpenseClaim.findById(claimId);
    if (!claim) throw ApiError.notFound("Expense claim not found");
    claim.status = "REIMBURSED";
    claim.reimbursedAt = new Date();
    await claim.save();
    return claim;
  }

  public static async reject(claimId: string, reason: string): Promise<IExpenseClaim> {
    const claim = await ExpenseClaim.findById(claimId);
    if (!claim) throw ApiError.notFound("Expense claim not found");
    claim.status = "REJECTED";
    claim.rejectionReason = reason;
    await claim.save();
    return claim;
  }
}
`);

writeService("TravelService.ts", `
import { TravelRequest, ITravelRequest } from "../models/index.js";
import { ApiError } from "../middleware/errorHandler.js";

export class TravelService {
  public static async getRequests(orgId: string, filters: any): Promise<ITravelRequest[]> {
    const query: any = { organizationId: orgId };
    if (filters.employeeId) query.employeeId = filters.employeeId;
    if (filters.status) query.status = filters.status;
    return TravelRequest.find(query).populate("employeeId managerId financeId").sort({ departureDate: -1 });
  }

  public static async createRequest(data: Partial<ITravelRequest>): Promise<ITravelRequest> {
    const count = await TravelRequest.countDocuments({ organizationId: data.organizationId });
    const requestCode = \`TRV-\${new Date().getFullYear()}-\${String(count + 1).padStart(4, "0")}\`;
    return TravelRequest.create({ ...data, requestCode, status: "SUBMITTED" });
  }

  public static async approveByManager(id: string, managerId: string, comments?: string): Promise<ITravelRequest> {
    const req = await TravelRequest.findById(id);
    if (!req) throw ApiError.notFound("Travel request not found");
    req.status = "MANAGER_APPROVED";
    req.managerId = managerId as any;
    req.managerComments = comments;
    await req.save();
    return req;
  }

  public static async approveByFinance(id: string, financeId: string, comments?: string): Promise<ITravelRequest> {
    const req = await TravelRequest.findById(id);
    if (!req) throw ApiError.notFound("Travel request not found");
    req.status = "FINANCE_APPROVED";
    req.financeId = financeId as any;
    req.financeComments = comments;
    await req.save();
    return req;
  }
}
`);

writeService("DocumentService.ts", `
import { DocumentRecord, IDocumentRecord } from "../models/index.js";
import { ApiError } from "../middleware/errorHandler.js";

export class DocumentService {
  public static async getDocuments(orgId: string, filters: any): Promise<IDocumentRecord[]> {
    const query: any = { organizationId: orgId };
    if (filters.employeeId) query.employeeId = filters.employeeId;
    if (filters.documentType) query.documentType = filters.documentType;
    return DocumentRecord.find(query).populate("employeeId verifiedBy").sort({ createdAt: -1 });
  }

  public static async createDocument(data: Partial<IDocumentRecord>): Promise<IDocumentRecord> {
    return DocumentRecord.create(data);
  }

  public static async verifyDocument(docId: string, verifiedBy: string): Promise<IDocumentRecord> {
    const doc = await DocumentRecord.findById(docId);
    if (!doc) throw ApiError.notFound("Document not found");
    doc.isVerified = true;
    doc.verifiedBy = verifiedBy as any;
    await doc.save();
    return doc;
  }

  public static async deleteDocument(docId: string): Promise<void> {
    await DocumentRecord.findByIdAndDelete(docId);
  }
}
`);
