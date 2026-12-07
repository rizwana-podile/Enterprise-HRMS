import { Designation, IDesignation } from "../models/index.js";
import { ApiError } from "../middleware/errorHandler.js";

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
    return Designation.create(data);
  }

  public static async update(id: string, data: Partial<IDesignation>, orgId?: string): Promise<IDesignation> {
    const query: any = { _id: id };
    if (orgId) query.organizationId = orgId;
    const desig = await Designation.findOneAndUpdate(query, { $set: data }, { new: true });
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
