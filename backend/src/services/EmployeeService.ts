import { Employee, IEmployee, User, Department, Designation, Organization } from "../models/index.js";
import { ApiError } from "../middleware/errorHandler.js";
import { CsvExporter } from "../utils/csvExporter.js";
import { hashPassword } from "../utils/password.js";
import { UserRole } from "../config/index.js";
import { LeaveService } from "./LeaveService.js";

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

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

    if (filters.search && filters.search.trim()) {
      const regex = new RegExp(escapeRegex(filters.search.trim()), "i");
      query.$or = [
        { firstName: regex },
        { lastName: regex },
        { employeeCode: regex },
        { email: regex },
      ];
    }

    const rawPage = Number(filters.page);
    const rawLimit = Number(filters.limit);
    const page = Number.isFinite(rawPage) && rawPage >= 1 ? Math.floor(rawPage) : 1;
    const limit = Number.isFinite(rawLimit) && rawLimit >= 1 ? Math.min(100, Math.floor(rawLimit)) : 20;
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
    if (!data.firstName || !data.lastName || typeof data.email !== "string" || !data.email.trim()) {
      throw ApiError.badRequest("firstName, lastName, and valid email are required");
    }
    if (!data.organizationId) {
      const firstOrg = await Organization.findOne();
      if (firstOrg) data.organizationId = firstOrg._id;
    }

    const existing = await Employee.findOne({
      organizationId: data.organizationId,
      $or: [{ employeeCode: data.employeeCode?.toUpperCase() }, { email: data.email?.toLowerCase() }],
    });
    if (existing) throw ApiError.conflict("Employee code or email already exists in this organization");

    if (!data.departmentId) {
      const dept = await Department.findOne({ organizationId: data.organizationId });
      if (dept) data.departmentId = dept._id;
    }

    if (!data.designationId) {
      const desig = await Designation.findOne({ organizationId: data.organizationId });
      if (desig) data.designationId = desig._id;
    }

    const employee = await Employee.create({
      ...data,
      employeeCode: (data.employeeCode || `EMP-${Date.now().toString().slice(-4)}`).toUpperCase(),
      email: data.email?.toLowerCase(),
      employmentStatus: data.employmentStatus || "ACTIVE",
      employmentType: data.employmentType || "FULL_TIME",
      joiningDate: data.joiningDate || new Date(),
    });

    // Auto-provision User login for the employee
    try {
      let user = await User.findOne({ email: employee.email.toLowerCase() });
      if (!user) {
        const passwordHash = await hashPassword("Password123!");
        user = await User.create({
          email: employee.email.toLowerCase(),
          passwordHash,
          role: UserRole.EMPLOYEE,
          organizationId: employee.organizationId,
          employeeId: employee._id,
          status: "ACTIVE",
        });
      } else {
        user.employeeId = employee._id;
        if (!user.organizationId) user.organizationId = employee.organizationId;
        await user.save();
      }
      employee.userId = user._id;
      await employee.save();
    } catch (err) {
      console.error("User auto-provisioning error on employee create:", err);
    }

    // Allocate initial leave balances
    try {
      await LeaveService.allocateInitialBalances(employee._id.toString(), employee.organizationId.toString());
    } catch (err) {
      console.error("Leave balance initial allocation error on employee create:", err);
    }

    return employee;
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
    const current = await Employee.findOne(query);
    if (!current) throw ApiError.notFound("Employee not found");

    const newStatus = current.employmentStatus === "ACTIVE" ? "TERMINATED" : "ACTIVE";
    const userStatus = newStatus === "ACTIVE" ? "ACTIVE" : "INACTIVE";

    const emp = await Employee.findOneAndUpdate(
      query,
      { $set: { employmentStatus: newStatus, "notes": reason || (newStatus === "ACTIVE" ? "Reactivated" : "Deactivated") } },
      { new: true }
    );
    if (!emp) throw ApiError.notFound("Employee not found");

    if (emp.userId) {
      await User.findByIdAndUpdate(emp.userId, { $set: { status: userStatus } });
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
      "Manager": e.managerId ? `${e.managerId.firstName} ${e.managerId.lastName}` : "None",
      "Status": e.employmentStatus,
      "Employment Type": e.employmentType,
      "Joining Date": e.joiningDate ? new Date(e.joiningDate).toISOString().split("T")[0] : "",
    }));

    return CsvExporter.toCsv(flatRows);
  }
}
