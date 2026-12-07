import { Organization, IOrganization, Department, Employee } from "../models/index.js";
import { ApiError } from "../middleware/errorHandler.js";

export class OrganizationService {
  public static async getAll(): Promise<IOrganization[]> {
    return Organization.find().sort({ name: 1 });
  }

  public static async getById(id: string): Promise<IOrganization> {
    const org = await Organization.findById(id);
    if (!org) throw ApiError.notFound("Organization not found");
    return org;
  }

  public static async create(data: Partial<IOrganization>): Promise<IOrganization> {
    const existing = await Organization.findOne({
      $or: [{ code: data.code?.toUpperCase() }, { domain: data.domain?.toLowerCase() }],
    });
    if (existing) throw ApiError.conflict("Organization code or domain already exists");
    return Organization.create(data);
  }

  public static async update(id: string, data: Partial<IOrganization>): Promise<IOrganization> {
    const org = await Organization.findByIdAndUpdate(id, { $set: data }, { new: true, runValidators: true });
    if (!org) throw ApiError.notFound("Organization not found");
    return org;
  }

  public static async getHierarchy(orgId: string): Promise<any> {
    const org = await Organization.findById(orgId);
    if (!org) throw ApiError.notFound("Organization not found");

    const departments = await Department.find({ organizationId: orgId }).populate("managerId");
    const employees = await Employee.find({ organizationId: orgId, employmentStatus: "ACTIVE" })
      .populate("designationId departmentId managerId")
      .select("firstName lastName employeeCode email avatarUrl departmentId designationId managerId");

    return {
      organization: { id: org._id, name: org.name, code: org.code },
      departments,
      employees,
    };
  }
}
