import { CompanyPolicy, ICompanyPolicy } from "../models/index.js";
import { ApiError } from "../middleware/errorHandler.js";

export class CompanyPolicyService {
  public static async getPolicies(orgId: string): Promise<ICompanyPolicy[]> {
    return CompanyPolicy.find({ organizationId: orgId, status: "PUBLISHED" }).sort({ title: 1 });
  }

  public static async createPolicy(data: Partial<ICompanyPolicy>): Promise<ICompanyPolicy> {
    if (!data?.title || typeof data.title !== "string" || !data.title.trim()) {
      throw ApiError.badRequest("Policy title is required");
    }
    return CompanyPolicy.create({ ...data, title: data.title.trim() });
  }

  public static async acknowledgePolicy(policyId: string, employeeId: string, orgId?: string): Promise<ICompanyPolicy> {
    if (!employeeId) throw ApiError.badRequest("employeeId is required");
    const query: any = { _id: policyId };
    if (orgId) query.organizationId = orgId;
    const policy = await CompanyPolicy.findOne(query);
    if (!policy) throw ApiError.notFound("Policy not found");
    if (policy.status && policy.status !== "PUBLISHED") {
      throw ApiError.badRequest("Only published policies can be acknowledged");
    }

    if (!Array.isArray(policy.acknowledgments)) {
      policy.acknowledgments = [];
    }
    const alreadyAck = policy.acknowledgments.some(a => a.employeeId?.toString() === String(employeeId));
    if (!alreadyAck) {
      policy.acknowledgments.push({ employeeId: employeeId as any, acknowledgedAt: new Date() });
      await policy.save();
    }
    return policy;
  }
}
