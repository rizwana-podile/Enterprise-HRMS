import { writeService } from "./service_writer.mjs";

writeService("AuthService.ts", `
import { User, IUser, Employee, Organization, AuditLog } from "../models/index.js";
import { hashPassword, comparePassword } from "../utils/password.js";
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from "../utils/jwt.js";
import { ApiError } from "../middleware/errorHandler.js";
import { UserRole } from "../config/index.js";

export class AuthService {
  public static async register(data: {
    email: string;
    password: string;
    role: UserRole;
    organizationId?: string;
    employeeId?: string;
  }): Promise<{ user: IUser; accessToken: string; refreshToken: string }> {
    const existing = await User.findOne({ email: data.email.toLowerCase() });
    if (existing) {
      throw ApiError.conflict("User with this email already exists");
    }

    const passwordHash = await hashPassword(data.password);
    const user = await User.create({
      email: data.email.toLowerCase(),
      passwordHash,
      role: data.role,
      organizationId: data.organizationId,
      employeeId: data.employeeId,
      status: "ACTIVE",
    });

    const payload = {
      userId: user._id.toString(),
      email: user.email,
      role: user.role,
      organizationId: user.organizationId?.toString(),
      employeeId: user.employeeId?.toString(),
    };

    const accessToken = generateAccessToken(payload);
    const refreshToken = generateRefreshToken(payload);

    return { user, accessToken, refreshToken };
  }

  public static async login(
    email: string,
    pass: string,
    ipAddress?: string,
    userAgent?: string
  ): Promise<{ user: any; accessToken: string; refreshToken: string; employee?: any; organization?: any }> {
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      throw ApiError.unauthorized("Invalid email or password");
    }

    if (user.status !== "ACTIVE") {
      throw ApiError.forbidden(\`Account is \${user.status.toLowerCase()}. Please contact your HR administrator.\`);
    }

    if (user.lockUntil && user.lockUntil > new Date()) {
      const waitMinutes = Math.ceil((user.lockUntil.getTime() - Date.now()) / (1000 * 60));
      throw ApiError.forbidden(\`Account is temporarily locked due to failed attempts. Try again in \${waitMinutes} minutes.\`);
    }

    const isValid = await comparePassword(pass, user.passwordHash);
    if (!isValid) {
      user.failedLoginAttempts += 1;
      if (user.failedLoginAttempts >= 5) {
        user.lockUntil = new Date(Date.now() + 15 * 60 * 1000); // 15 min lock
      }
      await user.save();
      throw ApiError.unauthorized("Invalid email or password");
    }

    user.failedLoginAttempts = 0;
    user.lockUntil = undefined;
    user.lastLoginAt = new Date();
    await user.save();

    const payload = {
      userId: user._id.toString(),
      email: user.email,
      role: user.role,
      organizationId: user.organizationId?.toString(),
      employeeId: user.employeeId?.toString(),
    };

    const accessToken = generateAccessToken(payload);
    const refreshToken = generateRefreshToken(payload);

    let employee = null;
    if (user.employeeId) {
      employee = await Employee.findById(user.employeeId).populate("departmentId designationId branchId managerId");
    }

    let organization = null;
    if (user.organizationId) {
      organization = await Organization.findById(user.organizationId);
    }

    // Audit log
    AuditLog.create({
      organizationId: user.organizationId,
      userId: user._id,
      userEmail: user.email,
      userRole: user.role,
      module: "auth",
      action: "login",
      entity: "User",
      entityId: user._id.toString(),
      timestamp: new Date(),
      ipAddress,
      userAgent,
    }).catch(() => {});

    return {
      user: {
        id: user._id,
        email: user.email,
        role: user.role,
        status: user.status,
        lastLoginAt: user.lastLoginAt,
      },
      accessToken,
      refreshToken,
      employee,
      organization,
    };
  }

  public static async refresh(token: string): Promise<{ accessToken: string; refreshToken: string }> {
    try {
      const payload = verifyRefreshToken(token);
      const user = await User.findById(payload.userId);
      if (!user || user.status !== "ACTIVE") {
        throw ApiError.unauthorized("User session expired or account disabled");
      }

      const newPayload = {
        userId: user._id.toString(),
        email: user.email,
        role: user.role,
        organizationId: user.organizationId?.toString(),
        employeeId: user.employeeId?.toString(),
      };

      const accessToken = generateAccessToken(newPayload);
      const refreshToken = generateRefreshToken(newPayload);

      return { accessToken, refreshToken };
    } catch {
      throw ApiError.unauthorized("Invalid or expired refresh token");
    }
  }

  public static async changePassword(userId: string, currentPass: string, newPass: string): Promise<void> {
    const user = await User.findById(userId);
    if (!user) throw ApiError.notFound("User not found");

    const match = await comparePassword(currentPass, user.passwordHash);
    if (!match) throw ApiError.badRequest("Current password is incorrect");

    user.passwordHash = await hashPassword(newPass);
    await user.save();
  }
}
`);

writeService("OrganizationService.ts", `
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
`);

writeService("BranchService.ts", `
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
`);

writeService("DepartmentService.ts", `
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
`);

writeService("TeamService.ts", `
import { Team, ITeam } from "../models/index.js";
import { ApiError } from "../middleware/errorHandler.js";

export class TeamService {
  public static async getByOrg(orgId: string): Promise<ITeam[]> {
    return Team.find({ organizationId: orgId })
      .populate("departmentId teamLeadId memberIds")
      .sort({ name: 1 });
  }

  public static async getById(id: string, orgId?: string): Promise<ITeam> {
    const query: any = { _id: id };
    if (orgId) query.organizationId = orgId;
    const team = await Team.findOne(query).populate("departmentId teamLeadId memberIds");
    if (!team) throw ApiError.notFound("Team not found");
    return team;
  }

  public static async create(data: Partial<ITeam>): Promise<ITeam> {
    return Team.create(data);
  }

  public static async update(id: string, data: Partial<ITeam>, orgId?: string): Promise<ITeam> {
    const query: any = { _id: id };
    if (orgId) query.organizationId = orgId;
    const team = await Team.findOneAndUpdate(query, { $set: data }, { new: true });
    if (!team) throw ApiError.notFound("Team not found");
    return team;
  }

  public static async delete(id: string, orgId?: string): Promise<void> {
    const query: any = { _id: id };
    if (orgId) query.organizationId = orgId;
    const res = await Team.findOneAndDelete(query);
    if (!res) throw ApiError.notFound("Team not found");
  }
}
`);

writeService("DesignationService.ts", `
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
`);

writeService("EmployeeService.ts", `
import { Employee, IEmployee, User } from "../models/index.js";
import { ApiError } from "../middleware/errorHandler.js";
import { CsvExporter } from "../utils/csvExporter.js";

export class EmployeeService {
  public static async getAll(
    orgId: string,
    filters: {
      departmentId?: string;
      employmentStatus?: string;
      employmentType?: string;
      search?: string;
      page?: number;
      limit?: number;
    }
  ): Promise<{ employees: IEmployee[]; total: number; page: number; totalPages: number }> {
    const query: any = { organizationId: orgId };

    if (filters.departmentId) query.departmentId = filters.departmentId;
    if (filters.employmentStatus) query.employmentStatus = filters.employmentStatus;
    if (filters.employmentType) query.employmentType = filters.employmentType;

    if (filters.search) {
      const regex = new RegExp(filters.search, "i");
      query.$or = [
        { firstName: regex },
        { lastName: regex },
        { employeeCode: regex },
        { email: regex },
      ];
    }

    const page = Math.max(1, filters.page || 1);
    const limit = Math.max(1, Math.min(100, filters.limit || 20));
    const skip = (page - 1) * limit;

    const [employees, total] = await Promise.all([
      Employee.find(query)
        .populate("departmentId designationId branchId managerId userId")
        .sort({ employeeCode: 1 })
        .skip(skip)
        .limit(limit),
      Employee.countDocuments(query),
    ]);

    return {
      employees,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    };
  }

  public static async getById(id: string, orgId?: string): Promise<IEmployee> {
    const query: any = { _id: id };
    if (orgId) query.organizationId = orgId;
    const emp = await Employee.findOne(query).populate("departmentId designationId branchId managerId teamId userId");
    if (!emp) throw ApiError.notFound("Employee not found");
    return emp;
  }

  public static async create(data: Partial<IEmployee>): Promise<IEmployee> {
    const existing = await Employee.findOne({
      organizationId: data.organizationId,
      $or: [{ employeeCode: data.employeeCode?.toUpperCase() }, { email: data.email?.toLowerCase() }],
    });
    if (existing) throw ApiError.conflict("Employee code or email already exists in this organization");
    return Employee.create(data);
  }

  public static async update(id: string, data: Partial<IEmployee>, orgId?: string): Promise<IEmployee> {
    const query: any = { _id: id };
    if (orgId) query.organizationId = orgId;
    const emp = await Employee.findOneAndUpdate(query, { $set: data }, { new: true, runValidators: true }).populate(
      "departmentId designationId branchId managerId"
    );
    if (!emp) throw ApiError.notFound("Employee not found");
    return emp;
  }

  public static async deactivate(id: string, reason: string, orgId?: string): Promise<IEmployee> {
    const query: any = { _id: id };
    if (orgId) query.organizationId = orgId;
    const emp = await Employee.findOneAndUpdate(
      query,
      { $set: { employmentStatus: "TERMINATED", "notes": reason } },
      { new: true }
    );
    if (!emp) throw ApiError.notFound("Employee not found");

    if (emp.userId) {
      await User.findByIdAndUpdate(emp.userId, { $set: { status: "INACTIVE" } });
    }
    return emp;
  }

  public static async exportCsv(orgId: string): Promise<string> {
    const employees = await Employee.find({ organizationId: orgId })
      .populate("departmentId designationId branchId managerId")
      .lean();

    const flatRows = employees.map((e: any) => ({
      "Employee Code": e.employeeCode,
      "First Name": e.firstName,
      "Last Name": e.lastName,
      "Email": e.email,
      "Phone": e.phone || "",
      "Department": e.departmentId?.name || "Unassigned",
      "Designation": e.designationId?.title || "Unassigned",
      "Branch": e.branchId?.name || "",
      "Manager": e.managerId ? \`\${e.managerId.firstName} \${e.managerId.lastName}\` : "None",
      "Status": e.employmentStatus,
      "Employment Type": e.employmentType,
      "Joining Date": e.joiningDate ? new Date(e.joiningDate).toISOString().split("T")[0] : "",
    }));

    return CsvExporter.toCsv(flatRows);
  }
}
`);
