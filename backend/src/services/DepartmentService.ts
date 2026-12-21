import { Department, IDepartment } from "../models/index.js";
import { ApiError } from "../middleware/errorHandler.js";

const ALLOWED_UPDATE_FIELDS = ["name", "code", "description", "branchId", "managerId", "parentDepartmentId", "costCenter", "isActive"];

export class DepartmentService {
  public static async getByOrg(orgId: string): Promise<IDepartment[]> {
    return Department.find({ organizationId: orgId })
      .populate("branchId managerId parentDepartmentId")
      .sort({ name: 1 });
  }

  public static async getById(id: string, orgId?: string): Promise<IDepartment> {
    const query: any = { _id: id };
    if (orgId) query.organizationId = orgId;
    const dept = await Department.findOne(query).populate("branchId managerId parentDepartmentId");
    if (!dept) throw ApiError.notFound("Department not found");
    return dept;
  }

  public static async create(data: Partial<IDepartment>): Promise<IDepartment> {
    if (!data?.name || typeof data.name !== "string" || !data.name.trim()) {
      throw ApiError.badRequest("Department name is required");
    }
    return Department.create({ ...data, name: data.name.trim() });
  }

  public static async update(id: string, data: Partial<IDepartment>, orgId?: string): Promise<IDepartment> {
    const query: any = { _id: id };
    if (orgId) query.organizationId = orgId;

    const sanitized: Record<string, any> = {};
    for (const key of ALLOWED_UPDATE_FIELDS) {
      if (Object.prototype.hasOwnProperty.call(data || {}, key) && (data as any)[key] !== undefined) {
        sanitized[key] = typeof (data as any)[key] === "string" ? (data as any)[key].trim() : (data as any)[key];
      }
    }
    if (sanitized.parentDepartmentId && String(sanitized.parentDepartmentId) === String(id)) {
      throw ApiError.badRequest("Department cannot be its own parent");
    }
    if (sanitized.name !== undefined && !sanitized.name) {
      throw ApiError.badRequest("Department name cannot be empty");
    }
    if (Object.keys(sanitized).length === 0) {
      throw ApiError.badRequest("No valid department fields provided for update");
    }

    const dept = await Department.findOneAndUpdate(query, { $set: sanitized }, { new: true });
    if (!dept) throw ApiError.notFound("Department not found");
    return dept;
  }

  public static async delete(id: string, orgId?: string): Promise<void> {
    const query: any = { _id: id };
    if (orgId) query.organizationId = orgId;
    const res = await Department.findOneAndDelete(query);
    if (!res) throw ApiError.notFound("Department not found");
  }
}
