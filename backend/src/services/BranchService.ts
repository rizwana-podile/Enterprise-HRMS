import { Branch, IBranch } from "../models/index.js";
import { ApiError } from "../middleware/errorHandler.js";

export class BranchService {
  public static async getByOrg(orgId: string): Promise<IBranch[]> {
    return Branch.find({ organizationId: orgId }).populate("branchHeadId").sort({ name: 1 });
  }

  public static async getById(id: string, orgId?: string): Promise<IBranch> {
    const query: any = { _id: id };
    if (orgId) query.organizationId = orgId;
    const branch = await Branch.findOne(query).populate("branchHeadId");
    if (!branch) throw ApiError.notFound("Branch not found");
    return branch;
  }

  public static async create(data: Partial<IBranch>): Promise<IBranch> {
    return Branch.create(data);
  }

  public static async update(id: string, data: Partial<IBranch>, orgId?: string): Promise<IBranch> {
    const query: any = { _id: id };
    if (orgId) query.organizationId = orgId;
    const branch = await Branch.findOneAndUpdate(query, { $set: data }, { new: true });
    if (!branch) throw ApiError.notFound("Branch not found");
    return branch;
  }

  public static async delete(id: string, orgId?: string): Promise<void> {
    const query: any = { _id: id };
    if (orgId) query.organizationId = orgId;
    const res = await Branch.findOneAndDelete(query);
    if (!res) throw ApiError.notFound("Branch not found");
  }
}
