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

  public static async createGoal(data: any): Promise<IGoal> {
    const validCategories = ["COMPANY", "DEPARTMENT", "INDIVIDUAL"];
    if (!data.category || !validCategories.includes(data.category.toUpperCase())) {
      data.category = "INDIVIDUAL";
    } else {
      data.category = data.category.toUpperCase();
    }
    if (!data.dueDate) {
      data.dueDate = data.targetDate ? new Date(data.targetDate) : new Date(Date.now() + 90 * 86400000);
    }
    if (!data.description) {
      data.description = data.title || "Goal description";
    }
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
