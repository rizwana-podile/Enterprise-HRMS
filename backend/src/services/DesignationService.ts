import { Designation, IDesignation } from "../models/index.js";
import { ApiError } from "../middleware/errorHandler.js";

const ALLOWED_UPDATE_FIELDS = ["title", "code", "level", "description", "departmentId", "minSalary", "maxSalary", "isActive"];

export class DesignationService {
  public static async getByOrg(orgId: string): Promise<IDesignation[]> {
    return Designation.find({ organizationId: orgId }).populate("departmentId").sort({ title: 1 });
  }

  public static async getById(id: string, orgId?: string): Promise<IDesignation> {
    const query: any = { _id: id };
    if (orgId) query.organizationId = orgId;
    const desig = await Designation.findOne(query).populate("departmentId");
    if (!desig) throw ApiError.notFound("Designation not found");
    return desig;
  }

  public static async create(data: Partial<IDesignation>): Promise<IDesignation> {
    if (!data?.title || typeof data.title !== "string" || !data.title.trim()) {
      throw ApiError.badRequest("Designation title is required");
    }
    return Designation.create({ ...data, title: data.title.trim() });
  }

  public static async update(id: string, data: Partial<IDesignation>, orgId?: string): Promise<IDesignation> {
    const query: any = { _id: id };
    if (orgId) query.organizationId = orgId;

    const sanitized: Record<string, any> = {};
    for (const key of ALLOWED_UPDATE_FIELDS) {
      if (Object.prototype.hasOwnProperty.call(data || {}, key) && (data as any)[key] !== undefined) {
        sanitized[key] = typeof (data as any)[key] === "string" ? (data as any)[key].trim() : (data as any)[key];
      }
    }
    if (sanitized.title !== undefined && !sanitized.title) {
      throw ApiError.badRequest("Designation title cannot be empty");
    }
    if (Object.keys(sanitized).length === 0) {
      throw ApiError.badRequest("No valid designation fields provided for update");
    }

    const desig = await Designation.findOneAndUpdate(query, { $set: sanitized }, { new: true });
    if (!desig) throw ApiError.notFound("Designation not found");
    return desig;
  }

  public static async delete(id: string, orgId?: string): Promise<void> {
    const query: any = { _id: id };
    if (orgId) query.organizationId = orgId;
    const res = await Designation.findOneAndDelete(query);
    if (!res) throw ApiError.notFound("Designation not found");
  }
}
