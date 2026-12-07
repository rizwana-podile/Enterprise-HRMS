import dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.resolve(__dirname, "../../../.env") });

const DEV_ACCESS_FALLBACK = "enterprise_hrms_super_secure_jwt_secret_key_2026";
const DEV_REFRESH_FALLBACK = "enterprise_hrms_super_secure_refresh_secret_key_2026";

export function resolveJwtSecret(env: NodeJS.ProcessEnv = process.env, type: "access" | "refresh" = "access"): string {
  const keyName = type === "access" ? "JWT_SECRET" : "JWT_REFRESH_SECRET";
  const devFallback = type === "access" ? DEV_ACCESS_FALLBACK : DEV_REFRESH_FALLBACK;
  const configured = env[keyName];
  if (env.NODE_ENV === "production") {
    if (!configured || configured === devFallback) {
      throw new Error(`${keyName} must be explicitly configured in production`);
    }
    return configured;
  }
  return configured || devFallback;
}

const clientUrl = process.env.CLIENT_URL || "http://localhost:5173";
const corsOrigins = (process.env.CORS_ORIGINS || clientUrl)
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);

export const Config = {
  port: parseInt(process.env.PORT || "5000", 10),
  nodeEnv: process.env.NODE_ENV || "development",
  apiPrefix: process.env.API_PREFIX || "/api",
  clientUrl,
  corsOrigins,
  mongoUri: process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/enterprise_hrms",
  jwt: {
    secret: resolveJwtSecret(process.env, "access"),
    expiresIn: process.env.JWT_EXPIRES_IN || "15m",
    refreshSecret: resolveJwtSecret(process.env, "refresh"),
    refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN || "7d",
  },
  bcrypt: {
    saltRounds: parseInt(process.env.BCRYPT_SALT_ROUNDS || "12", 10),
  },
  rateLimit: {
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || "900000", 10),
    max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || "1000", 10),
  },
  upload: {
    maxSizeBytes: parseInt(process.env.MAX_FILE_SIZE_BYTES || "10485760", 10), // 10MB
    uploadDir: path.resolve(__dirname, "../../../uploads"),
  },
  audit: {
    enabled: process.env.ENABLE_AUDIT_LOGGING !== "false",
    retentionDays: parseInt(process.env.AUDIT_RETENTION_DAYS || "365", 10),
  },
};

export enum UserRole {
  SUPER_ADMIN = "SUPER_ADMIN",
  ORG_ADMIN = "ORG_ADMIN",
  HR_ADMIN = "HR_ADMIN",
  HR_MANAGER = "HR_MANAGER",
  DEPARTMENT_MANAGER = "DEPARTMENT_MANAGER",
  TEAM_LEAD = "TEAM_LEAD",
  RECRUITER = "RECRUITER",
  PAYROLL_ADMIN = "PAYROLL_ADMIN",
  FINANCE_MANAGER = "FINANCE_MANAGER",
  EMPLOYEE = "EMPLOYEE",
  CANDIDATE = "CANDIDATE",
  AUDITOR = "AUDITOR",
}

export enum PermissionAction {
  CREATE = "create",
  READ = "read",
  UPDATE = "update",
  DELETE = "delete",
  APPROVE = "approve",
  REJECT = "reject",
  EXPORT = "export",
  MANAGE = "manage",
  CONFIGURE = "configure",
}

export enum ModuleName {
  ORGANIZATIONS = "organizations",
  DEPARTMENTS = "departments",
  DESIGNATIONS = "designations",
  EMPLOYEES = "employees",
  RECRUITMENT = "recruitment",
  ONBOARDING = "onboarding",
  ATTENDANCE = "attendance",
  LEAVES = "leaves",
  SHIFTS = "shifts",
  PAYROLL = "payroll",
  PERFORMANCE = "performance",
  TRAINING = "training",
  ASSETS = "assets",
  EXPENSES = "expenses",
  TRAVEL = "travel",
  DOCUMENTS = "documents",
  HELPDESK = "helpdesk",
  ANNOUNCEMENTS = "announcements",
  POLICIES = "policies",
  REPORTS = "reports",
  AUDIT_LOGS = "audit_logs",
  SETTINGS = "settings",
}

export const RolePermissionsMap: Record<UserRole, Partial<Record<ModuleName, PermissionAction[]>>> = {
  [UserRole.SUPER_ADMIN]: {
    [ModuleName.ORGANIZATIONS]: [PermissionAction.CREATE, PermissionAction.READ, PermissionAction.UPDATE, PermissionAction.DELETE, PermissionAction.MANAGE, PermissionAction.CONFIGURE],
    [ModuleName.DEPARTMENTS]: [PermissionAction.CREATE, PermissionAction.READ, PermissionAction.UPDATE, PermissionAction.DELETE, PermissionAction.MANAGE],
    [ModuleName.DESIGNATIONS]: [PermissionAction.CREATE, PermissionAction.READ, PermissionAction.UPDATE, PermissionAction.DELETE, PermissionAction.MANAGE],
    [ModuleName.EMPLOYEES]: [PermissionAction.CREATE, PermissionAction.READ, PermissionAction.UPDATE, PermissionAction.DELETE, PermissionAction.MANAGE, PermissionAction.EXPORT],
    [ModuleName.RECRUITMENT]: [PermissionAction.CREATE, PermissionAction.READ, PermissionAction.UPDATE, PermissionAction.DELETE, PermissionAction.MANAGE],
    [ModuleName.ONBOARDING]: [PermissionAction.CREATE, PermissionAction.READ, PermissionAction.UPDATE, PermissionAction.DELETE, PermissionAction.MANAGE],
    [ModuleName.ATTENDANCE]: [PermissionAction.CREATE, PermissionAction.READ, PermissionAction.UPDATE, PermissionAction.DELETE, PermissionAction.APPROVE, PermissionAction.EXPORT],
    [ModuleName.LEAVES]: [PermissionAction.CREATE, PermissionAction.READ, PermissionAction.UPDATE, PermissionAction.DELETE, PermissionAction.APPROVE, PermissionAction.REJECT, PermissionAction.EXPORT],
    [ModuleName.SHIFTS]: [PermissionAction.CREATE, PermissionAction.READ, PermissionAction.UPDATE, PermissionAction.DELETE, PermissionAction.MANAGE],
    [ModuleName.PAYROLL]: [PermissionAction.CREATE, PermissionAction.READ, PermissionAction.UPDATE, PermissionAction.DELETE, PermissionAction.APPROVE, PermissionAction.EXPORT, PermissionAction.MANAGE, PermissionAction.CONFIGURE],
    [ModuleName.PERFORMANCE]: [PermissionAction.CREATE, PermissionAction.READ, PermissionAction.UPDATE, PermissionAction.DELETE, PermissionAction.MANAGE],
    [ModuleName.TRAINING]: [PermissionAction.CREATE, PermissionAction.READ, PermissionAction.UPDATE, PermissionAction.DELETE, PermissionAction.MANAGE],
    [ModuleName.ASSETS]: [PermissionAction.CREATE, PermissionAction.READ, PermissionAction.UPDATE, PermissionAction.DELETE, PermissionAction.MANAGE],
    [ModuleName.EXPENSES]: [PermissionAction.CREATE, PermissionAction.READ, PermissionAction.UPDATE, PermissionAction.DELETE, PermissionAction.APPROVE, PermissionAction.REJECT],
    [ModuleName.TRAVEL]: [PermissionAction.CREATE, PermissionAction.READ, PermissionAction.UPDATE, PermissionAction.DELETE, PermissionAction.APPROVE, PermissionAction.REJECT],
    [ModuleName.DOCUMENTS]: [PermissionAction.CREATE, PermissionAction.READ, PermissionAction.UPDATE, PermissionAction.DELETE, PermissionAction.MANAGE],
    [ModuleName.HELPDESK]: [PermissionAction.CREATE, PermissionAction.READ, PermissionAction.UPDATE, PermissionAction.DELETE, PermissionAction.MANAGE],
    [ModuleName.ANNOUNCEMENTS]: [PermissionAction.CREATE, PermissionAction.READ, PermissionAction.UPDATE, PermissionAction.DELETE, PermissionAction.MANAGE],
    [ModuleName.POLICIES]: [PermissionAction.CREATE, PermissionAction.READ, PermissionAction.UPDATE, PermissionAction.DELETE, PermissionAction.MANAGE],
    [ModuleName.REPORTS]: [PermissionAction.READ, PermissionAction.EXPORT],
    [ModuleName.AUDIT_LOGS]: [PermissionAction.READ, PermissionAction.EXPORT],
    [ModuleName.SETTINGS]: [PermissionAction.CREATE, PermissionAction.READ, PermissionAction.UPDATE, PermissionAction.CONFIGURE, PermissionAction.MANAGE],
  },
  [UserRole.ORG_ADMIN]: {
    [ModuleName.ORGANIZATIONS]: [PermissionAction.READ, PermissionAction.UPDATE, PermissionAction.CONFIGURE],
    [ModuleName.DEPARTMENTS]: [PermissionAction.CREATE, PermissionAction.READ, PermissionAction.UPDATE, PermissionAction.DELETE, PermissionAction.MANAGE],
    [ModuleName.DESIGNATIONS]: [PermissionAction.CREATE, PermissionAction.READ, PermissionAction.UPDATE, PermissionAction.DELETE, PermissionAction.MANAGE],
    [ModuleName.EMPLOYEES]: [PermissionAction.CREATE, PermissionAction.READ, PermissionAction.UPDATE, PermissionAction.DELETE, PermissionAction.MANAGE, PermissionAction.EXPORT],
    [ModuleName.RECRUITMENT]: [PermissionAction.CREATE, PermissionAction.READ, PermissionAction.UPDATE, PermissionAction.DELETE, PermissionAction.MANAGE],
    [ModuleName.ONBOARDING]: [PermissionAction.CREATE, PermissionAction.READ, PermissionAction.UPDATE, PermissionAction.DELETE, PermissionAction.MANAGE],
    [ModuleName.ATTENDANCE]: [PermissionAction.READ, PermissionAction.UPDATE, PermissionAction.APPROVE, PermissionAction.EXPORT],
    [ModuleName.LEAVES]: [PermissionAction.READ, PermissionAction.APPROVE, PermissionAction.REJECT, PermissionAction.EXPORT],
    [ModuleName.SHIFTS]: [PermissionAction.CREATE, PermissionAction.READ, PermissionAction.UPDATE, PermissionAction.DELETE, PermissionAction.MANAGE],
    [ModuleName.PAYROLL]: [PermissionAction.READ, PermissionAction.APPROVE, PermissionAction.EXPORT],
    [ModuleName.PERFORMANCE]: [PermissionAction.CREATE, PermissionAction.READ, PermissionAction.UPDATE, PermissionAction.DELETE, PermissionAction.MANAGE],
    [ModuleName.TRAINING]: [PermissionAction.CREATE, PermissionAction.READ, PermissionAction.UPDATE, PermissionAction.DELETE, PermissionAction.MANAGE],
    [ModuleName.ASSETS]: [PermissionAction.CREATE, PermissionAction.READ, PermissionAction.UPDATE, PermissionAction.DELETE, PermissionAction.MANAGE],
    [ModuleName.EXPENSES]: [PermissionAction.READ, PermissionAction.APPROVE, PermissionAction.REJECT],
    [ModuleName.TRAVEL]: [PermissionAction.READ, PermissionAction.APPROVE, PermissionAction.REJECT],
    [ModuleName.DOCUMENTS]: [PermissionAction.CREATE, PermissionAction.READ, PermissionAction.UPDATE, PermissionAction.DELETE, PermissionAction.MANAGE],
    [ModuleName.HELPDESK]: [PermissionAction.CREATE, PermissionAction.READ, PermissionAction.UPDATE, PermissionAction.DELETE, PermissionAction.MANAGE],
    [ModuleName.ANNOUNCEMENTS]: [PermissionAction.CREATE, PermissionAction.READ, PermissionAction.UPDATE, PermissionAction.DELETE, PermissionAction.MANAGE],
    [ModuleName.POLICIES]: [PermissionAction.CREATE, PermissionAction.READ, PermissionAction.UPDATE, PermissionAction.DELETE, PermissionAction.MANAGE],
    [ModuleName.REPORTS]: [PermissionAction.READ, PermissionAction.EXPORT],
    [ModuleName.AUDIT_LOGS]: [PermissionAction.READ, PermissionAction.EXPORT],
    [ModuleName.SETTINGS]: [PermissionAction.READ, PermissionAction.UPDATE, PermissionAction.CONFIGURE],
  },
  [UserRole.HR_ADMIN]: {
    [ModuleName.DEPARTMENTS]: [PermissionAction.CREATE, PermissionAction.READ, PermissionAction.UPDATE, PermissionAction.MANAGE],
    [ModuleName.DESIGNATIONS]: [PermissionAction.CREATE, PermissionAction.READ, PermissionAction.UPDATE, PermissionAction.MANAGE],
    [ModuleName.EMPLOYEES]: [PermissionAction.CREATE, PermissionAction.READ, PermissionAction.UPDATE, PermissionAction.DELETE, PermissionAction.MANAGE, PermissionAction.EXPORT],
    [ModuleName.RECRUITMENT]: [PermissionAction.CREATE, PermissionAction.READ, PermissionAction.UPDATE, PermissionAction.DELETE, PermissionAction.MANAGE],
    [ModuleName.ONBOARDING]: [PermissionAction.CREATE, PermissionAction.READ, PermissionAction.UPDATE, PermissionAction.DELETE, PermissionAction.MANAGE],
    [ModuleName.ATTENDANCE]: [PermissionAction.READ, PermissionAction.UPDATE, PermissionAction.APPROVE, PermissionAction.EXPORT],
    [ModuleName.LEAVES]: [PermissionAction.READ, PermissionAction.APPROVE, PermissionAction.REJECT, PermissionAction.EXPORT],
    [ModuleName.SHIFTS]: [PermissionAction.CREATE, PermissionAction.READ, PermissionAction.UPDATE, PermissionAction.MANAGE],
    [ModuleName.PAYROLL]: [PermissionAction.READ, PermissionAction.EXPORT],
    [ModuleName.PERFORMANCE]: [PermissionAction.CREATE, PermissionAction.READ, PermissionAction.UPDATE, PermissionAction.MANAGE],
    [ModuleName.TRAINING]: [PermissionAction.CREATE, PermissionAction.READ, PermissionAction.UPDATE, PermissionAction.MANAGE],
    [ModuleName.ASSETS]: [PermissionAction.READ, PermissionAction.UPDATE],
    [ModuleName.EXPENSES]: [PermissionAction.READ],
    [ModuleName.TRAVEL]: [PermissionAction.READ],
    [ModuleName.DOCUMENTS]: [PermissionAction.CREATE, PermissionAction.READ, PermissionAction.UPDATE, PermissionAction.DELETE, PermissionAction.MANAGE],
    [ModuleName.HELPDESK]: [PermissionAction.READ, PermissionAction.UPDATE, PermissionAction.MANAGE],
    [ModuleName.ANNOUNCEMENTS]: [PermissionAction.CREATE, PermissionAction.READ, PermissionAction.UPDATE, PermissionAction.DELETE],
    [ModuleName.POLICIES]: [PermissionAction.CREATE, PermissionAction.READ, PermissionAction.UPDATE, PermissionAction.MANAGE],
    [ModuleName.REPORTS]: [PermissionAction.READ, PermissionAction.EXPORT],
    [ModuleName.AUDIT_LOGS]: [PermissionAction.READ],
  },
  [UserRole.HR_MANAGER]: {
    [ModuleName.EMPLOYEES]: [PermissionAction.CREATE, PermissionAction.READ, PermissionAction.UPDATE, PermissionAction.EXPORT],
    [ModuleName.RECRUITMENT]: [PermissionAction.CREATE, PermissionAction.READ, PermissionAction.UPDATE],
    [ModuleName.ONBOARDING]: [PermissionAction.CREATE, PermissionAction.READ, PermissionAction.UPDATE],
    [ModuleName.ATTENDANCE]: [PermissionAction.READ, PermissionAction.APPROVE, PermissionAction.EXPORT],
    [ModuleName.LEAVES]: [PermissionAction.READ, PermissionAction.APPROVE, PermissionAction.REJECT, PermissionAction.EXPORT],
    [ModuleName.SHIFTS]: [PermissionAction.READ, PermissionAction.UPDATE],
    [ModuleName.PERFORMANCE]: [PermissionAction.READ, PermissionAction.UPDATE],
    [ModuleName.TRAINING]: [PermissionAction.CREATE, PermissionAction.READ, PermissionAction.UPDATE],
    [ModuleName.DOCUMENTS]: [PermissionAction.CREATE, PermissionAction.READ, PermissionAction.UPDATE],
    [ModuleName.HELPDESK]: [PermissionAction.READ, PermissionAction.UPDATE],
    [ModuleName.ANNOUNCEMENTS]: [PermissionAction.CREATE, PermissionAction.READ],
    [ModuleName.POLICIES]: [PermissionAction.READ],
    [ModuleName.REPORTS]: [PermissionAction.READ, PermissionAction.EXPORT],
  },
  [UserRole.DEPARTMENT_MANAGER]: {
    [ModuleName.EMPLOYEES]: [PermissionAction.READ],
    [ModuleName.ATTENDANCE]: [PermissionAction.READ, PermissionAction.APPROVE],
    [ModuleName.LEAVES]: [PermissionAction.READ, PermissionAction.APPROVE, PermissionAction.REJECT],
    [ModuleName.SHIFTS]: [PermissionAction.READ, PermissionAction.UPDATE, PermissionAction.APPROVE],
    [ModuleName.PERFORMANCE]: [PermissionAction.CREATE, PermissionAction.READ, PermissionAction.UPDATE, PermissionAction.APPROVE],
    [ModuleName.EXPENSES]: [PermissionAction.READ, PermissionAction.APPROVE, PermissionAction.REJECT],
    [ModuleName.TRAVEL]: [PermissionAction.READ, PermissionAction.APPROVE, PermissionAction.REJECT],
    [ModuleName.DOCUMENTS]: [PermissionAction.READ],
    [ModuleName.HELPDESK]: [PermissionAction.CREATE, PermissionAction.READ],
    [ModuleName.ANNOUNCEMENTS]: [PermissionAction.READ],
    [ModuleName.POLICIES]: [PermissionAction.READ],
    [ModuleName.REPORTS]: [PermissionAction.READ],
  },
  [UserRole.TEAM_LEAD]: {
    [ModuleName.EMPLOYEES]: [PermissionAction.READ],
    [ModuleName.ATTENDANCE]: [PermissionAction.READ],
    [ModuleName.LEAVES]: [PermissionAction.READ],
    [ModuleName.SHIFTS]: [PermissionAction.READ],
    [ModuleName.PERFORMANCE]: [PermissionAction.READ, PermissionAction.UPDATE],
    [ModuleName.DOCUMENTS]: [PermissionAction.READ],
    [ModuleName.HELPDESK]: [PermissionAction.CREATE, PermissionAction.READ],
    [ModuleName.ANNOUNCEMENTS]: [PermissionAction.READ],
    [ModuleName.POLICIES]: [PermissionAction.READ],
  },
  [UserRole.RECRUITER]: {
    [ModuleName.RECRUITMENT]: [PermissionAction.CREATE, PermissionAction.READ, PermissionAction.UPDATE, PermissionAction.DELETE, PermissionAction.MANAGE],
    [ModuleName.ONBOARDING]: [PermissionAction.CREATE, PermissionAction.READ, PermissionAction.UPDATE],
    [ModuleName.DOCUMENTS]: [PermissionAction.CREATE, PermissionAction.READ],
    [ModuleName.ANNOUNCEMENTS]: [PermissionAction.READ],
    [ModuleName.POLICIES]: [PermissionAction.READ],
    [ModuleName.REPORTS]: [PermissionAction.READ, PermissionAction.EXPORT],
  },
  [UserRole.PAYROLL_ADMIN]: {
    [ModuleName.PAYROLL]: [PermissionAction.CREATE, PermissionAction.READ, PermissionAction.UPDATE, PermissionAction.DELETE, PermissionAction.MANAGE, PermissionAction.APPROVE, PermissionAction.EXPORT, PermissionAction.CONFIGURE],
    [ModuleName.EMPLOYEES]: [PermissionAction.READ],
    [ModuleName.ATTENDANCE]: [PermissionAction.READ, PermissionAction.EXPORT],
    [ModuleName.LEAVES]: [PermissionAction.READ, PermissionAction.EXPORT],
    [ModuleName.EXPENSES]: [PermissionAction.READ, PermissionAction.EXPORT],
    [ModuleName.REPORTS]: [PermissionAction.READ, PermissionAction.EXPORT],
  },
  [UserRole.FINANCE_MANAGER]: {
    [ModuleName.EXPENSES]: [PermissionAction.READ, PermissionAction.APPROVE, PermissionAction.REJECT, PermissionAction.EXPORT],
    [ModuleName.TRAVEL]: [PermissionAction.READ, PermissionAction.APPROVE, PermissionAction.REJECT, PermissionAction.EXPORT],
    [ModuleName.PAYROLL]: [PermissionAction.READ, PermissionAction.APPROVE, PermissionAction.EXPORT],
    [ModuleName.REPORTS]: [PermissionAction.READ, PermissionAction.EXPORT],
  },
  [UserRole.EMPLOYEE]: {
    [ModuleName.EMPLOYEES]: [PermissionAction.READ, PermissionAction.UPDATE], // Self profile
    [ModuleName.ATTENDANCE]: [PermissionAction.CREATE, PermissionAction.READ], // Clock in/out
    [ModuleName.LEAVES]: [PermissionAction.CREATE, PermissionAction.READ, PermissionAction.DELETE], // Apply/cancel
    [ModuleName.SHIFTS]: [PermissionAction.READ, PermissionAction.CREATE], // Swap request
    [ModuleName.PAYROLL]: [PermissionAction.READ], // Self payslips
    [ModuleName.PERFORMANCE]: [PermissionAction.READ, PermissionAction.UPDATE], // Self goals/reviews
    [ModuleName.TRAINING]: [PermissionAction.READ, PermissionAction.CREATE], // Self enrollment
    [ModuleName.ASSETS]: [PermissionAction.READ], // Assigned assets
    [ModuleName.EXPENSES]: [PermissionAction.CREATE, PermissionAction.READ], // Self claims
    [ModuleName.TRAVEL]: [PermissionAction.CREATE, PermissionAction.READ], // Self travel
    [ModuleName.DOCUMENTS]: [PermissionAction.CREATE, PermissionAction.READ], // Self documents
    [ModuleName.HELPDESK]: [PermissionAction.CREATE, PermissionAction.READ], // Self tickets
    [ModuleName.ANNOUNCEMENTS]: [PermissionAction.READ],
    [ModuleName.POLICIES]: [PermissionAction.READ, PermissionAction.UPDATE], // Acknowledge
  },
  [UserRole.CANDIDATE]: {
    [ModuleName.RECRUITMENT]: [PermissionAction.READ, PermissionAction.CREATE],
    [ModuleName.DOCUMENTS]: [PermissionAction.CREATE, PermissionAction.READ],
  },
  [UserRole.AUDITOR]: {
    [ModuleName.ORGANIZATIONS]: [PermissionAction.READ],
    [ModuleName.DEPARTMENTS]: [PermissionAction.READ],
    [ModuleName.DESIGNATIONS]: [PermissionAction.READ],
    [ModuleName.EMPLOYEES]: [PermissionAction.READ, PermissionAction.EXPORT],
    [ModuleName.ATTENDANCE]: [PermissionAction.READ, PermissionAction.EXPORT],
    [ModuleName.LEAVES]: [PermissionAction.READ, PermissionAction.EXPORT],
    [ModuleName.PAYROLL]: [PermissionAction.READ, PermissionAction.EXPORT],
    [ModuleName.EXPENSES]: [PermissionAction.READ, PermissionAction.EXPORT],
    [ModuleName.TRAVEL]: [PermissionAction.READ, PermissionAction.EXPORT],
    [ModuleName.REPORTS]: [PermissionAction.READ, PermissionAction.EXPORT],
    [ModuleName.AUDIT_LOGS]: [PermissionAction.READ, PermissionAction.EXPORT],
  },
};
