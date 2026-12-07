import { Department, IDepartment } from "../models/index.js";
import { ApiError } from "../middleware/errorHandler.js";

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
    return Department.create(data);
  }

  public static async update(id: string, data: Partial<IDepartment>, orgId?: string): Promise<IDepartment> {
    const query: any = { _id: id };
    if (orgId) query.organizationId = orgId;
    const dept = await Department.findOneAndUpdate(query, { $set: data }, { new: true });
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
