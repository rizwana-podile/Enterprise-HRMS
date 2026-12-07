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
  }): Promise<{ user: { id: any; email: string; role: UserRole; status: string }; accessToken: string; refreshToken: string }> {
    if (typeof data.email !== "string" || !data.email.trim()) {
      throw ApiError.badRequest("Valid email is required");
    }
    if (typeof data.password !== "string" || data.password.length < 8) {
      throw ApiError.badRequest("Password must be at least 8 characters");
    }

    const normalizedEmail = data.email.trim().toLowerCase();
    const existing = await User.findOne({ email: normalizedEmail });
    if (existing) {
      throw ApiError.conflict("User with this email already exists");
    }

    const safeRole = data.role === UserRole.CANDIDATE ? UserRole.CANDIDATE : UserRole.EMPLOYEE;
    const passwordHash = await hashPassword(data.password);
    const user = await User.create({
      email: normalizedEmail,
      passwordHash,
      role: safeRole,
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

    return {
      user: {
        id: user._id,
        email: user.email,
        role: user.role,
        status: user.status,
      },
      accessToken,
      refreshToken,
    };
  }

  public static async login(
    email: string,
    pass: string,
    ipAddress?: string,
    userAgent?: string
  ): Promise<{ user: any; accessToken: string; refreshToken: string; employee?: any; organization?: any }> {
    if (typeof email !== "string" || typeof pass !== "string") {
      throw ApiError.badRequest("Email and password must be strings");
    }
    const user = await User.findOne({ email: email.trim().toLowerCase() });
    if (!user) {
      throw ApiError.unauthorized("Invalid email or password");
    }

    if (user.status !== "ACTIVE") {
      throw ApiError.forbidden(`Account is ${user.status.toLowerCase()}. Please contact your HR administrator.`);
    }

    if (user.lockUntil && user.lockUntil > new Date()) {
      const waitMinutes = Math.ceil((user.lockUntil.getTime() - Date.now()) / (1000 * 60));
      throw ApiError.forbidden(`Account is temporarily locked due to failed attempts. Try again in ${waitMinutes} minutes.`);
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
    if (typeof newPass !== "string" || newPass.length < 8) {
      throw ApiError.badRequest("New password must be at least 8 characters");
    }
    const user = await User.findById(userId);
    if (!user) throw ApiError.notFound("User not found");

    const match = await comparePassword(currentPass, user.passwordHash);
    if (!match) throw ApiError.badRequest("Current password is incorrect");

    user.passwordHash = await hashPassword(newPass);
    await user.save();
  }
}
