import { CompanyPolicy, ICompanyPolicy } from "../models/index.js";
import { ApiError } from "../middleware/errorHandler.js";

export class CompanyPolicyService {
  public static async getPolicies(orgId: string): Promise<ICompanyPolicy[]> {
    return CompanyPolicy.find({ organizationId: orgId, status: "PUBLISHED" }).sort({ title: 1 });
  }

  public static async createPolicy(data: Partial<ICompanyPolicy>): Promise<ICompanyPolicy> {
    return CompanyPolicy.create(data);
  }

  public static async acknowledgePolicy(policyId: string, employeeId: string): Promise<ICompanyPolicy> {
    const policy = await CompanyPolicy.findById(policyId);
    if (!policy) throw ApiError.notFound("Policy not found");

    const alreadyAck = policy.acknowledgments.some(a => a.employeeId?.toString() === employeeId);
    if (!alreadyAck) {
      policy.acknowledgments.push({ employeeId: employeeId as any, acknowledgedAt: new Date() });
      await policy.save();
    }
    return policy;
  }
}
