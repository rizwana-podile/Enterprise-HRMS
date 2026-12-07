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
    const amount = Number(data.amount);
    if (!Number.isFinite(amount) || amount <= 0) {
      throw ApiError.badRequest("Expense claim amount must be greater than zero");
    }
    const count = await ExpenseClaim.countDocuments({ organizationId: data.organizationId });
    const claimCode = `EXP-${new Date().getFullYear()}-${String(count + 1).padStart(4, "0")}`;
    return ExpenseClaim.create({ ...data, amount, claimCode, status: "SUBMITTED" });
  }

  public static async approveByManager(claimId: string, managerId: string, comments?: string): Promise<IExpenseClaim> {
    const claim = await ExpenseClaim.findById(claimId);
    if (!claim) throw ApiError.notFound("Expense claim not found");
    if (claim.status !== "SUBMITTED") {
      throw ApiError.badRequest(`Manager approval requires status 'SUBMITTED', got '${claim.status}'`);
    }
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
    if (claim.status !== "MANAGER_APPROVED") {
      throw ApiError.badRequest(`Finance approval requires status 'MANAGER_APPROVED', got '${claim.status}'`);
    }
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
    if (claim.status !== "FINANCE_APPROVED") {
      throw ApiError.badRequest(`Reimbursement requires status 'FINANCE_APPROVED', got '${claim.status}'`);
    }
    claim.status = "REIMBURSED";
    claim.reimbursedAt = new Date();
    await claim.save();
    return claim;
  }

  public static async reject(claimId: string, reason: string): Promise<IExpenseClaim> {
    if (typeof reason !== "string" || !reason.trim()) {
      throw ApiError.badRequest("Rejection reason is required");
    }
    const claim = await ExpenseClaim.findById(claimId);
    if (!claim) throw ApiError.notFound("Expense claim not found");
    if (claim.status === "REIMBURSED" || claim.status === "REJECTED") {
      throw ApiError.badRequest(`Cannot reject expense claim from status '${claim.status}'`);
    }
    claim.status = "REJECTED";
    claim.rejectionReason = reason.trim();
    await claim.save();
    return claim;
  }
}
