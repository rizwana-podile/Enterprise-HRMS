import fs from "fs";
import path from "path";

const baseDir = "C:/Users/user/.gemini/antigravity/scratch/enterprise-hrms/backend/src";

function writeFile(relPath, content) {
  const fullPath = path.join(baseDir, relPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content.trim() + "\n", "utf8");
  console.log(`[Generated] ${relPath}`);
}

// 1. utils/jwt.ts
writeFile("utils/jwt.ts", `
import jwt from "jsonwebtoken";
import { Config, UserRole } from "../config/index.js";

export interface TokenPayload {
  userId: string;
  email: string;
  role: UserRole;
  organizationId?: string;
  employeeId?: string;
}

export function generateAccessToken(payload: TokenPayload): string {
  return jwt.sign(payload, Config.jwt.secret, {
    expiresIn: Config.jwt.expiresIn as any,
  });
}

export function generateRefreshToken(payload: TokenPayload): string {
  return jwt.sign(payload, Config.jwt.refreshSecret, {
    expiresIn: Config.jwt.refreshExpiresIn as any,
  });
}

export function verifyAccessToken(token: string): TokenPayload {
  return jwt.verify(token, Config.jwt.secret) as TokenPayload;
}

export function verifyRefreshToken(token: string): TokenPayload {
  return jwt.verify(token, Config.jwt.refreshSecret) as TokenPayload;
}
`);

// 2. utils/password.ts
writeFile("utils/password.ts", `
import bcrypt from "bcryptjs";
import { Config } from "../config/index.js";

export async function hashPassword(plainText: string): Promise<string> {
  const salt = await bcrypt.genSalt(Config.bcrypt.saltRounds);
  return bcrypt.hash(plainText, salt);
}

export async function comparePassword(plainText: string, hashed: string): Promise<boolean> {
  return bcrypt.compare(plainText, hashed);
}
`);

// 3. utils/logger.ts
writeFile("utils/logger.ts", `
export enum LogLevel {
  INFO = "INFO",
  WARN = "WARN",
  ERROR = "ERROR",
  DEBUG = "DEBUG",
}

export class Logger {
  private static format(level: LogLevel, message: string, meta?: any): string {
    const timestamp = new Date().toISOString();
    const metaStr = meta ? " " + JSON.stringify(meta) : "";
    return \`[\${timestamp}] [\${level}] \${message}\${metaStr}\`;
  }

  public static info(message: string, meta?: any) {
    console.log(this.format(LogLevel.INFO, message, meta));
  }

  public static warn(message: string, meta?: any) {
    console.warn(this.format(LogLevel.WARN, message, meta));
  }

  public static error(message: string, meta?: any) {
    console.error(this.format(LogLevel.ERROR, message, meta));
  }

  public static debug(message: string, meta?: any) {
    if (process.env.NODE_ENV !== "production") {
      console.debug(this.format(LogLevel.DEBUG, message, meta));
    }
  }
}
`);

// 4. utils/payrollEngine.ts
writeFile("utils/payrollEngine.ts", `
export interface SalaryComponentsInput {
  basicSalary: number;
  hraPercentage?: number;
  specialAllowancePercentage?: number;
  conveyance?: number;
  medicalAllowance?: number;
  customAllowances?: { name: string; amount: number }[];
  customDeductions?: { name: string; amount: number }[];
  bonus?: number;
  overtimeHours?: number;
  overtimeHourlyRate?: number;
  unpaidDays?: number;
  totalWorkingDaysInMonth?: number;
}

export interface PayrollCalculationResult {
  basicSalary: number;
  hra: number;
  specialAllowance: number;
  conveyance: number;
  medicalAllowance: number;
  otherAllowancesTotal: number;
  grossSalary: number;
  providentFund: number;
  incomeTax: number;
  employeeStateInsurance: number;
  professionalTax: number;
  lossOfPayDeduction: number;
  otherDeductionsTotal: number;
  totalDeductions: number;
  bonus: number;
  overtimePay: number;
  netSalary: number;
  breakdown: {
    earnings: { name: string; amount: number }[];
    deductions: { name: string; amount: number }[];
  };
}

export class PayrollEngine {
  public static calculate(input: SalaryComponentsInput): PayrollCalculationResult {
    const basic = Math.max(0, input.basicSalary);
    const hraRate = input.hraPercentage ?? 40;
    const specialRate = input.specialAllowancePercentage ?? 15;

    const hra = Math.round((basic * hraRate) / 100);
    const specialAllowance = Math.round((basic * specialRate) / 100);
    const conveyance = Math.max(0, input.conveyance ?? 1600);
    const medicalAllowance = Math.max(0, input.medicalAllowance ?? 1250);

    let otherAllowancesTotal = 0;
    const earningsBreakdown: { name: string; amount: number }[] = [
      { name: "Basic Salary", amount: basic },
      { name: "House Rent Allowance (HRA)", amount: hra },
      { name: "Special Allowance", amount: specialAllowance },
      { name: "Conveyance Allowance", amount: conveyance },
      { name: "Medical Allowance", amount: medicalAllowance },
    ];

    if (input.customAllowances && input.customAllowances.length > 0) {
      for (const item of input.customAllowances) {
        otherAllowancesTotal += Math.max(0, item.amount);
        earningsBreakdown.push({ name: item.name, amount: Math.max(0, item.amount) });
      }
    }

    const bonus = Math.max(0, input.bonus ?? 0);
    if (bonus > 0) {
      earningsBreakdown.push({ name: "Performance Bonus", amount: bonus });
    }

    const overtimeHours = Math.max(0, input.overtimeHours ?? 0);
    const overtimeRate = Math.max(0, input.overtimeHourlyRate ?? 0);
    const overtimePay = Math.round(overtimeHours * overtimeRate);
    if (overtimePay > 0) {
      earningsBreakdown.push({ name: \`Overtime (\${overtimeHours} hrs)\`, amount: overtimePay });
    }

    const grossSalary = basic + hra + specialAllowance + conveyance + medicalAllowance + otherAllowancesTotal + bonus + overtimePay;

    // Deductions
    // Provident Fund (typically 12% of basic up to cap)
    const pf = Math.round(Math.min(basic, 15000) * 0.12);

    // ESI (if gross <= 21000, 0.75% of gross)
    const esi = grossSalary <= 21000 ? Math.round(grossSalary * 0.0075) : 0;

    // Professional Tax (standard slab approx 200/mo)
    const pt = grossSalary > 15000 ? 200 : grossSalary > 10000 ? 150 : 0;

    // Loss of Pay (LOP)
    const workingDays = Math.max(1, input.totalWorkingDaysInMonth ?? 30);
    const unpaidDays = Math.max(0, input.unpaidDays ?? 0);
    const dailyRate = grossSalary / workingDays;
    const lossOfPayDeduction = Math.round(dailyRate * unpaidDays);

    // Income Tax estimate (progressive simplified)
    const annualizedGross = grossSalary * 12;
    let annualTax = 0;
    if (annualizedGross > 1500000) {
      annualTax = (annualizedGross - 1500000) * 0.3 + 150000;
    } else if (annualizedGross > 1000000) {
      annualTax = (annualizedGross - 1000000) * 0.2 + 50000;
    } else if (annualizedGross > 500000) {
      annualTax = (annualizedGross - 500000) * 0.1;
    }
    const monthlyIncomeTax = Math.round(annualTax / 12);

    let otherDeductionsTotal = 0;
    const deductionsBreakdown: { name: string; amount: number }[] = [
      { name: "Provident Fund (PF)", amount: pf },
      { name: "Income Tax / TDS", amount: monthlyIncomeTax },
      { name: "Professional Tax (PT)", amount: pt },
    ];

    if (esi > 0) {
      deductionsBreakdown.push({ name: "Employee State Insurance (ESI)", amount: esi });
    }

    if (lossOfPayDeduction > 0) {
      deductionsBreakdown.push({ name: \`Loss of Pay (\${unpaidDays} days)\`, amount: lossOfPayDeduction });
    }

    if (input.customDeductions && input.customDeductions.length > 0) {
      for (const item of input.customDeductions) {
        otherDeductionsTotal += Math.max(0, item.amount);
        deductionsBreakdown.push({ name: item.name, amount: Math.max(0, item.amount) });
      }
    }

    const totalDeductions = pf + monthlyIncomeTax + esi + pt + lossOfPayDeduction + otherDeductionsTotal;
    const netSalary = Math.max(0, grossSalary - totalDeductions);

    return {
      basicSalary: basic,
      hra,
      specialAllowance,
      conveyance,
      medicalAllowance,
      otherAllowancesTotal,
      grossSalary,
      providentFund: pf,
      incomeTax: monthlyIncomeTax,
      employeeStateInsurance: esi,
      professionalTax: pt,
      lossOfPayDeduction,
      otherDeductionsTotal,
      totalDeductions,
      bonus,
      overtimePay,
      netSalary,
      breakdown: {
        earnings: earningsBreakdown,
        deductions: deductionsBreakdown,
      },
    };
  }
}
`);

// 5. utils/attendanceEngine.ts
writeFile("utils/attendanceEngine.ts", `
export interface PunchCalculationInput {
  checkIn: Date;
  checkOut?: Date;
  shiftStartTime: string; // "09:00"
  shiftEndTime: string;   // "18:00"
  graceMinutes?: number;  // 15
  expectedWorkHours?: number; // 8
}

export interface PunchCalculationResult {
  totalMinutes: number;
  totalHours: number;
  isLate: boolean;
  lateMinutes: number;
  isEarlyDeparture: boolean;
  earlyDepartureMinutes: number;
  isOvertime: boolean;
  overtimeMinutes: number;
  status: "PRESENT" | "HALF_DAY" | "ABSENT";
}

export class AttendanceEngine {
  public static calculate(input: PunchCalculationInput): PunchCalculationResult {
    const checkIn = new Date(input.checkIn);
    const graceMinutes = input.graceMinutes ?? 15;
    const expectedHours = input.expectedWorkHours ?? 8;

    const [startH, startM] = input.shiftStartTime.split(":").map(Number);
    const shiftStart = new Date(checkIn);
    shiftStart.setHours(startH, startM, 0, 0);

    const shiftStartWithGrace = new Date(shiftStart.getTime() + graceMinutes * 60 * 1000);

    let lateMinutes = 0;
    let isLate = false;
    if (checkIn.getTime() > shiftStartWithGrace.getTime()) {
      isLate = true;
      lateMinutes = Math.round((checkIn.getTime() - shiftStart.getTime()) / (1000 * 60));
    }

    if (!input.checkOut) {
      return {
        totalMinutes: 0,
        totalHours: 0,
        isLate,
        lateMinutes,
        isEarlyDeparture: false,
        earlyDepartureMinutes: 0,
        isOvertime: false,
        overtimeMinutes: 0,
        status: "PRESENT",
      };
    }

    const checkOut = new Date(input.checkOut);
    const totalMinutes = Math.max(0, Math.round((checkOut.getTime() - checkIn.getTime()) / (1000 * 60)));
    const totalHours = parseFloat((totalMinutes / 60).toFixed(2));

    const [endH, endM] = input.shiftEndTime.split(":").map(Number);
    const shiftEnd = new Date(checkIn);
    shiftEnd.setHours(endH, endM, 0, 0);

    let earlyDepartureMinutes = 0;
    let isEarlyDeparture = false;
    if (checkOut.getTime() < shiftEnd.getTime()) {
      isEarlyDeparture = true;
      earlyDepartureMinutes = Math.round((shiftEnd.getTime() - checkOut.getTime()) / (1000 * 60));
    }

    const expectedMinutes = expectedHours * 60;
    let isOvertime = false;
    let overtimeMinutes = 0;
    if (totalMinutes > expectedMinutes) {
      isOvertime = true;
      overtimeMinutes = totalMinutes - expectedMinutes;
    }

    let status: "PRESENT" | "HALF_DAY" | "ABSENT" = "PRESENT";
    if (totalHours < 4) {
      status = "ABSENT";
    } else if (totalHours < expectedHours - 1) {
      status = "HALF_DAY";
    }

    return {
      totalMinutes,
      totalHours,
      isLate,
      lateMinutes,
      isEarlyDeparture,
      earlyDepartureMinutes,
      isOvertime,
      overtimeMinutes,
      status,
    };
  }
}
`);

// 6. utils/emailService.ts
writeFile("utils/emailService.ts", `
import { Logger } from "./logger.js";

export interface EmailPayload {
  to: string;
  subject: string;
  bodyHtml: string;
  templateType: "WELCOME" | "RESET_PASSWORD" | "INTERVIEW_INVITE" | "OFFER_LETTER" | "LEAVE_APPROVAL" | "LEAVE_REJECTION" | "PAYSLIP_READY" | "TICKET_UPDATE" | "ANNOUNCEMENT";
  context?: Record<string, any>;
}

export class EmailService {
  public static async send(payload: EmailPayload): Promise<{ success: boolean; messageId: string }> {
    const messageId = "msg_" + Math.random().toString(36).substring(2, 12);
    // In dev / production logger mode, log cleanly
    Logger.info(\`[EmailService] Dispatched email (\${payload.templateType}) to \${payload.to} | Subject: \${payload.subject} | ID: \${messageId}\`);
    return { success: true, messageId };
  }

  public static renderWelcomeTemplate(employeeName: string, email: string, tempPass: string, orgName: string): string {
    return \`
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 8px;">
        <h2 style="color: #4f46e5;">Welcome to \${orgName}!</h2>
        <p>Dear \${employeeName},</p>
        <p>Your enterprise employee account has been created. Here are your credentials:</p>
        <ul>
          <li><strong>Email:</strong> \${email}</li>
          <li><strong>Temporary Password:</strong> \${tempPass}</li>
        </ul>
        <p>Please log in and update your password immediately.</p>
        <a href="http://localhost:5173/login" style="display: inline-block; padding: 10px 20px; background-color: #4f46e5; color: #ffffff; text-decoration: none; border-radius: 6px; font-weight: bold;">Log In to Portal</a>
      </div>
    \`;
  }

  public static renderLeaveStatusTemplate(employeeName: string, leaveType: string, status: string, startDate: string, endDate: string): string {
    return \`
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 8px;">
        <h2 style="color: #4f46e5;">Leave Request Update</h2>
        <p>Dear \${employeeName},</p>
        <p>Your leave application for <strong>\${leaveType}</strong> from <strong>\${startDate}</strong> to <strong>\${endDate}</strong> has been <strong>\${status}</strong>.</p>
        <p>View your updated leave balance in your self-service portal.</p>
      </div>
    \`;
  }
}
`);

// 7. utils/csvExporter.ts
writeFile("utils/csvExporter.ts", `
export class CsvExporter {
  public static toCsv(rows: Record<string, any>[], headers?: string[]): string {
    if (!rows || rows.length === 0) return "";
    const cols = headers || Object.keys(rows[0]);
    const headerLine = cols.map(c => \`"\${c}"\`).join(",");
    const dataLines = rows.map(row => {
      return cols.map(col => {
        const val = row[col];
        if (val === null || val === undefined) return '""';
        if (typeof val === "object") return \`"\${JSON.stringify(val).replace(/"/g, '""')}"\`;
        return \`"\${String(val).replace(/"/g, '""')}"\`;
      }).join(",");
    });
    return [headerLine, ...dataLines].join("\\n");
  }
}
`);

// 8. middleware/errorHandler.ts
writeFile("middleware/errorHandler.ts", `
import { Request, Response, NextFunction } from "express";
import { Logger } from "../utils/logger.js";

export class ApiError extends Error {
  public statusCode: number;
  public details?: any;

  constructor(statusCode: number, message: string, details?: any) {
    super(message);
    this.statusCode = statusCode;
    this.details = details;
    Object.setPrototypeOf(this, ApiError.prototype);
  }

  public static badRequest(message = "Bad Request", details?: any) {
    return new ApiError(400, message, details);
  }

  public static unauthorized(message = "Unauthorized access") {
    return new ApiError(401, message);
  }

  public static forbidden(message = "Forbidden: Insufficient privileges") {
    return new ApiError(403, message);
  }

  public static notFound(message = "Resource not found") {
    return new ApiError(404, message);
  }

  public static conflict(message = "Resource conflict") {
    return new ApiError(409, message);
  }

  public static unprocessable(message = "Unprocessable entity", details?: any) {
    return new ApiError(422, message, details);
  }

  public static internal(message = "Internal Server Error") {
    return new ApiError(500, message);
  }
}

export function errorHandler(err: any, req: Request, res: Response, next: NextFunction): void {
  Logger.error(\`[\${req.method}] \${req.url} - Error: \${err.message}\`, {
    stack: process.env.NODE_ENV !== "production" ? err.stack : undefined,
  });

  if (err instanceof ApiError) {
    res.status(err.statusCode).json({
      success: false,
      error: {
        message: err.message,
        statusCode: err.statusCode,
        details: err.details,
      },
    });
    return;
  }

  // Mongoose duplicate key error
  if (err.code === 11000) {
    const field = Object.keys(err.keyPattern || {})[0] || "field";
    res.status(409).json({
      success: false,
      error: {
        message: \`Duplicate entry detected for \${field}\`,
        statusCode: 409,
      },
    });
    return;
  }

  // Mongoose validation error
  if (err.name === "ValidationError") {
    const details = Object.values(err.errors || {}).map((e: any) => e.message);
    res.status(422).json({
      success: false,
      error: {
        message: "Database validation failed",
        statusCode: 422,
        details,
      },
    });
    return;
  }

  res.status(500).json({
    success: false,
    error: {
      message: "An internal server error occurred",
      statusCode: 500,
    },
  });
}
`);

// 9. middleware/auth.ts
writeFile("middleware/auth.ts", `
import { Request, Response, NextFunction } from "express";
import { verifyAccessToken, TokenPayload } from "../utils/jwt.js";
import { ApiError } from "./errorHandler.js";
import { User } from "../models/User.js";

declare global {
  namespace Express {
    interface Request {
      user?: TokenPayload & { status?: string };
    }
  }
}

export async function authenticate(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      throw ApiError.unauthorized("Authentication token is missing or malformed");
    }

    const token = authHeader.split(" ")[1];
    const payload = verifyAccessToken(token);

    // Verify user is active in DB
    const user = await User.findById(payload.userId).select("status organizationId employeeId role");
    if (!user || user.status !== "ACTIVE") {
      throw ApiError.unauthorized("User account is inactive or not found");
    }

    req.user = {
      ...payload,
      organizationId: user.organizationId?.toString() || payload.organizationId,
      employeeId: user.employeeId?.toString() || payload.employeeId,
      role: user.role,
      status: user.status,
    };

    next();
  } catch (error: any) {
    if (error.name === "TokenExpiredError") {
      next(ApiError.unauthorized("Access token has expired"));
    } else if (error.name === "JsonWebTokenError") {
      next(ApiError.unauthorized("Invalid access token"));
    } else {
      next(error);
    }
  }
}
`);

// 10. middleware/rbac.ts
writeFile("middleware/rbac.ts", `
import { Request, Response, NextFunction } from "express";
import { UserRole, ModuleName, PermissionAction, RolePermissionsMap } from "../config/index.js";
import { ApiError } from "./errorHandler.js";

export function authorizeRoles(...allowedRoles: UserRole[]) {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user) {
      return next(ApiError.unauthorized());
    }

    if (!allowedRoles.includes(req.user.role)) {
      return next(ApiError.forbidden(\`Access denied. Requires one of roles: \${allowedRoles.join(", ")}\`));
    }

    next();
  };
}

export function authorizePermission(module: ModuleName, action: PermissionAction) {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user) {
      return next(ApiError.unauthorized());
    }

    if (req.user.role === UserRole.SUPER_ADMIN) {
      return next(); // Super admin bypass
    }

    const rolePerms = RolePermissionsMap[req.user.role];
    const moduleActions = rolePerms?.[module];

    if (!moduleActions || !moduleActions.includes(action)) {
      return next(
        ApiError.forbidden(
          \`Insufficient permissions: Role '\${req.user.role}' cannot perform '\${action}' on '\${module}'\`
        )
      );
    }

    next();
  };
}
`);

// 11. middleware/auditLogger.ts
writeFile("middleware/auditLogger.ts", `
import { Request, Response, NextFunction } from "express";
import { AuditLog } from "../models/AuditLog.js";
import { Config, ModuleName } from "../config/index.js";

export function auditLogMiddleware(module: ModuleName, action: string, entityType: string) {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    if (!Config.audit.enabled) {
      return next();
    }

    const originalJson = res.json;
    res.json = function (body: any) {
      res.json = originalJson;

      // Only log successful mutating operations
      if (res.statusCode >= 200 && res.statusCode < 300 && ["POST", "PUT", "PATCH", "DELETE"].includes(req.method)) {
        const entityId = req.params.id || body?.data?._id || body?.data?.id || "N/A";
        const ipAddress = (req.headers["x-forwarded-for"] as string) || req.socket.remoteAddress || "127.0.0.1";

        AuditLog.create({
          organizationId: req.user?.organizationId,
          userId: req.user?.userId,
          userEmail: req.user?.email || "system",
          userRole: req.user?.role || "UNKNOWN",
          module,
          action,
          entity: entityType,
          entityId: String(entityId),
          timestamp: new Date(),
          ipAddress,
          userAgent: req.headers["user-agent"] || "",
          newValues: req.method !== "DELETE" ? req.body : undefined,
        }).catch(err => console.error("[AuditLogMiddleware] Failed to write audit log:", err));
      }

      return res.json(body);
    };

    next();
  };
}
`);

// 12. middleware/rateLimiter.ts
writeFile("middleware/rateLimiter.ts", `
import rateLimit from "express-rate-limit";
import { Config } from "../config/index.js";

export const globalRateLimiter = rateLimit({
  windowMs: Config.rateLimit.windowMs,
  max: Config.rateLimit.max,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: {
      message: "Too many requests from this client. Please try again later.",
      statusCode: 429,
    },
  },
});

export const authRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 50, // 50 attempts per 15 min
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: {
      message: "Too many authentication attempts. Please try again later.",
      statusCode: 429,
    },
  },
});
`);

// 13. middleware/upload.ts
writeFile("middleware/upload.ts", `
import multer from "multer";
import path from "path";
import fs from "fs";
import { Config } from "../config/index.js";
import { ApiError } from "./errorHandler.js";

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    let subfolder = "documents";
    if (file.fieldname === "avatar") subfolder = "avatars";
    else if (file.fieldname === "resume") subfolder = "resumes";
    else if (file.fieldname === "receipt") subfolder = "receipts";

    const targetDir = path.join(Config.upload.uploadDir, subfolder);
    fs.mkdirSync(targetDir, { recursive: true });
    cb(null, targetDir);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, \`\${file.fieldname}-\${uniqueSuffix}\${ext}\`);
  },
});

const fileFilter = (req: any, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
  const allowedExtensions = [".jpg", ".jpeg", ".png", ".pdf", ".docx", ".doc", ".xlsx", ".csv", ".zip"];
  const ext = path.extname(file.originalname).toLowerCase();

  if (allowedExtensions.includes(ext)) {
    cb(null, true);
  } else {
    cb(new ApiError(400, \`Unsupported file type: \${ext}. Allowed: \${allowedExtensions.join(", ")}\`));
  }
};

export const upload = multer({
  storage,
  limits: { fileSize: Config.upload.maxSizeBytes },
  fileFilter,
});
`);

console.log("Core utilities and middleware created successfully.");
