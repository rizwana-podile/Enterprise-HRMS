import { Onboarding, IOnboarding } from "../models/index.js";
import { ApiError } from "../middleware/errorHandler.js";

export class OnboardingService {
  public static async getByOrg(orgId: string): Promise<IOnboarding[]> {
    return Onboarding.find({ organizationId: orgId }).populate("employeeId buddyId").sort({ createdAt: -1 });
  }

  public static async getByEmployeeId(empId: string, orgId?: string): Promise<IOnboarding> {
    const query: any = { employeeId: empId };
    if (orgId) query.organizationId = orgId;
    const ob = await Onboarding.findOne(query).populate("employeeId buddyId");
    if (!ob) throw ApiError.notFound("Onboarding record not found");
    return ob;
  }

  public static async create(data: Partial<IOnboarding>): Promise<IOnboarding> {
    const defaultChecklist = [
      { id: "doc_1", title: "Submit Signed Offer Letter & Employment Contract", category: "DOCUMENT" as const, isCompleted: false },
      { id: "doc_2", title: "Submit Government ID Proof & Tax Identification", category: "DOCUMENT" as const, isCompleted: false },
      { id: "doc_3", title: "Submit Bank Account & Routing Information", category: "DOCUMENT" as const, isCompleted: false },
      { id: "it_1", title: "Provision Corporate Laptop & Developer Environment", category: "IT_SETUP" as const, isCompleted: false },
      { id: "it_2", title: "Configure Corporate Email, Slack, and VPN Access", category: "IT_SETUP" as const, isCompleted: false },
      { id: "hr_1", title: "Complete HR Benefits & Health Insurance Orientation", category: "HR_ORIENTATION" as const, isCompleted: false },
      { id: "hr_2", title: "1-on-1 Introduction Meeting with Department Manager & Buddy", category: "HR_ORIENTATION" as const, isCompleted: false },
      { id: "pol_1", title: "Read and Electronically Acknowledge Code of Conduct & IT Policies", category: "POLICY" as const, isCompleted: false },
      { id: "trn_1", title: "Complete Mandatory Information Security Awareness Training", category: "TRAINING" as const, isCompleted: false },
    ];

    return Onboarding.create({
      ...data,
      checklist: Array.isArray(data.checklist) && data.checklist.length > 0 ? data.checklist : defaultChecklist,
      completionPercentage: 0,
      status: "IN_PROGRESS",
    });
  }

  public static async toggleChecklistItem(
    onboardingId: string,
    itemId: string,
    isCompleted: boolean,
    completedBy?: string,
    orgId?: string
  ): Promise<IOnboarding> {
    const query: any = { _id: onboardingId };
    if (orgId) query.organizationId = orgId;
    const ob = await Onboarding.findOne(query);
    if (!ob) throw ApiError.notFound("Onboarding record not found");

    const checklist = Array.isArray(ob.checklist) ? ob.checklist : [];
    const item = checklist.find(c => c.id === itemId);
    if (!item) throw ApiError.notFound("Checklist item not found");

    item.isCompleted = Boolean(isCompleted);
    item.completedAt = item.isCompleted ? new Date() : undefined;
    if (completedBy) item.completedBy = completedBy as any;

    const completedCount = checklist.filter(c => c.isCompleted).length;
    ob.completionPercentage = checklist.length > 0 ? Math.round((completedCount / checklist.length) * 100) : 0;
    ob.status = ob.completionPercentage === 100 ? "COMPLETED" : "IN_PROGRESS";

    await ob.save();
    return ob;
  }
}
