import { Branch, IBranch } from "../models/index.js";
import { ApiError } from "../middleware/errorHandler.js";

const ALLOWED_UPDATE_FIELDS = ["name", "code", "address", "city", "state", "country", "phone", "email", "branchHeadId", "timezone", "isActive"];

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
    if (!data?.name || typeof data.name !== "string" || !data.name.trim()) {
      throw ApiError.badRequest("Branch name is required");
    }
    return Branch.create({ ...data, name: data.name.trim() });
  }

  public static async update(id: string, data: Partial<IBranch>, orgId?: string): Promise<IBranch> {
    const query: any = { _id: id };
    if (orgId) query.organizationId = orgId;

    const sanitized: Record<string, any> = {};
    for (const key of ALLOWED_UPDATE_FIELDS) {
      if (Object.prototype.hasOwnProperty.call(data || {}, key) && (data as any)[key] !== undefined) {
        sanitized[key] = typeof (data as any)[key] === "string" ? (data as any)[key].trim() : (data as any)[key];
      }
    }
    if (sanitized.name !== undefined && !sanitized.name) {
      throw ApiError.badRequest("Branch name cannot be empty");
    }
    if (Object.keys(sanitized).length === 0) {
      throw ApiError.badRequest("No valid branch fields provided for update");
    }

    const branch = await Branch.findOneAndUpdate(query, { $set: sanitized }, { new: true });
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
