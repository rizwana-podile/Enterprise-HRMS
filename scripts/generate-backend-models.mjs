import fs from "fs";
import path from "path";

const baseDir = "C:/Users/user/.gemini/antigravity/scratch/enterprise-hrms/backend/src/models";

function writeModel(fileName, content) {
  const fullPath = path.join(baseDir, fileName);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content.trim() + "\n", "utf8");
  console.log(`[Model Generated] ${fileName}`);
}

// 1. User.ts
writeModel("User.ts", `
import mongoose, { Schema, Document, Model } from "mongoose";
import { UserRole } from "../config/index.js";

export interface IUser extends Document {
  email: string;
  passwordHash: string;
  role: UserRole;
  status: "ACTIVE" | "INACTIVE" | "SUSPENDED" | "PENDING_ACTIVATION";
  organizationId?: mongoose.Types.ObjectId;
  employeeId?: mongoose.Types.ObjectId;
  lastLoginAt?: Date;
  failedLoginAttempts: number;
  lockUntil?: Date;
  passwordResetToken?: string;
  passwordResetExpires?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: Object.values(UserRole), default: UserRole.EMPLOYEE, required: true, index: true },
    status: { type: String, enum: ["ACTIVE", "INACTIVE", "SUSPENDED", "PENDING_ACTIVATION"], default: "ACTIVE", index: true },
    organizationId: { type: Schema.Types.ObjectId, ref: "Organization", index: true },
    employeeId: { type: Schema.Types.ObjectId, ref: "Employee", index: true },
    lastLoginAt: { type: Date },
    failedLoginAttempts: { type: Number, default: 0 },
    lockUntil: { type: Date },
    passwordResetToken: { type: String },
    passwordResetExpires: { type: Date },
  },
  { timestamps: true }
);

UserSchema.virtual("isLocked").get(function (this: IUser) {
  return !!(this.lockUntil && this.lockUntil > new Date());
});

export const User: Model<IUser> = mongoose.model<IUser>("User", UserSchema);
`);

// 2. Organization.ts
writeModel("Organization.ts", `
import mongoose, { Schema, Document, Model } from "mongoose";

export interface IOrganization extends Document {
  name: string;
  code: string;
  legalName?: string;
  industry: string;
  domain: string;
  logoUrl?: string;
  taxId?: string;
  registrationNumber?: string;
  phone?: string;
  email: string;
  website?: string;
  address: {
    street: string;
    city: string;
    state: string;
    country: string;
    postalCode: string;
  };
  currency: string;
  timezone: string;
  fiscalYearStartMonth: number; // 1-12
  fiscalYearEndMonth: number;
  workingDays: string[]; // ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]
  status: "ACTIVE" | "INACTIVE";
  settings: {
    allowEmployeeCheckIn: boolean;
    requireCheckInLocation: boolean;
    overtimeMultiplier: number;
    sandwichLeaveRule: boolean;
    standardDailyWorkHours: number;
  };
  createdAt: Date;
  updatedAt: Date;
}

const OrganizationSchema = new Schema<IOrganization>(
  {
    name: { type: String, required: true, trim: true, index: true },
    code: { type: String, required: true, unique: true, uppercase: true, trim: true },
    legalName: { type: String },
    industry: { type: String, required: true },
    domain: { type: String, required: true, unique: true, lowercase: true },
    logoUrl: { type: String },
    taxId: { type: String },
    registrationNumber: { type: String },
    phone: { type: String },
    email: { type: String, required: true, lowercase: true },
    website: { type: String },
    address: {
      street: { type: String, default: "" },
      city: { type: String, default: "" },
      state: { type: String, default: "" },
      country: { type: String, default: "" },
      postalCode: { type: String, default: "" },
    },
    currency: { type: String, default: "USD" },
    timezone: { type: String, default: "UTC" },
    fiscalYearStartMonth: { type: Number, default: 4 }, // April
    fiscalYearEndMonth: { type: Number, default: 3 },   // March
    workingDays: { type: [String], default: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"] },
    status: { type: String, enum: ["ACTIVE", "INACTIVE"], default: "ACTIVE" },
    settings: {
      allowEmployeeCheckIn: { type: Boolean, default: true },
      requireCheckInLocation: { type: Boolean, default: false },
      overtimeMultiplier: { type: Number, default: 1.5 },
      sandwichLeaveRule: { type: Boolean, default: false },
      standardDailyWorkHours: { type: Number, default: 8 },
    },
  },
  { timestamps: true }
);

export const Organization: Model<IOrganization> = mongoose.model<IOrganization>("Organization", OrganizationSchema);
`);

// 3. Branch.ts
writeModel("Branch.ts", `
import mongoose, { Schema, Document, Model } from "mongoose";

export interface IBranch extends Document {
  organizationId: mongoose.Types.ObjectId;
  name: string;
  code: string;
  phone?: string;
  email?: string;
  address: {
    street: string;
    city: string;
    state: string;
    country: string;
    postalCode: string;
  };
  branchHeadId?: mongoose.Types.ObjectId;
  geofence?: {
    latitude: number;
    longitude: number;
    radiusMeters: number;
  };
  holidayList: { name: string; date: Date; isOptional: boolean }[];
  status: "ACTIVE" | "INACTIVE";
  createdAt: Date;
  updatedAt: Date;
}

const BranchSchema = new Schema<IBranch>(
  {
    organizationId: { type: Schema.Types.ObjectId, ref: "Organization", required: true, index: true },
    name: { type: String, required: true, trim: true },
    code: { type: String, required: true, uppercase: true, trim: true },
    phone: { type: String },
    email: { type: String },
    address: {
      street: { type: String, default: "" },
      city: { type: String, default: "" },
      state: { type: String, default: "" },
      country: { type: String, default: "" },
      postalCode: { type: String, default: "" },
    },
    branchHeadId: { type: Schema.Types.ObjectId, ref: "Employee" },
    geofence: {
      latitude: { type: Number },
      longitude: { type: Number },
      radiusMeters: { type: Number, default: 200 },
    },
    holidayList: [
      {
        name: { type: String, required: true },
        date: { type: Date, required: true },
        isOptional: { type: Boolean, default: false },
      },
    ],
    status: { type: String, enum: ["ACTIVE", "INACTIVE"], default: "ACTIVE" },
  },
  { timestamps: true }
);

BranchSchema.index({ organizationId: 1, code: 1 }, { unique: true });

export const Branch: Model<IBranch> = mongoose.model<IBranch>("Branch", BranchSchema);
`);

// 4. Department.ts
writeModel("Department.ts", `
import mongoose, { Schema, Document, Model } from "mongoose";

export interface IDepartment extends Document {
  organizationId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  name: string;
  code: string;
  description?: string;
  parentDepartmentId?: mongoose.Types.ObjectId;
  managerId?: mongoose.Types.ObjectId;
  budget?: number;
  status: "ACTIVE" | "INACTIVE";
  createdAt: Date;
  updatedAt: Date;
}

const DepartmentSchema = new Schema<IDepartment>(
  {
    organizationId: { type: Schema.Types.ObjectId, ref: "Organization", required: true, index: true },
    branchId: { type: Schema.Types.ObjectId, ref: "Branch" },
    name: { type: String, required: true, trim: true },
    code: { type: String, required: true, uppercase: true, trim: true },
    description: { type: String },
    parentDepartmentId: { type: Schema.Types.ObjectId, ref: "Department" },
    managerId: { type: Schema.Types.ObjectId, ref: "Employee" },
    budget: { type: Number, default: 0 },
    status: { type: String, enum: ["ACTIVE", "INACTIVE"], default: "ACTIVE" },
  },
  { timestamps: true }
);

DepartmentSchema.index({ organizationId: 1, code: 1 }, { unique: true });

export const Department: Model<IDepartment> = mongoose.model<IDepartment>("Department", DepartmentSchema);
`);

// 5. Team.ts
writeModel("Team.ts", `
import mongoose, { Schema, Document, Model } from "mongoose";

export interface ITeam extends Document {
  organizationId: mongoose.Types.ObjectId;
  departmentId: mongoose.Types.ObjectId;
  name: string;
  code: string;
  description?: string;
  teamLeadId?: mongoose.Types.ObjectId;
  memberIds: mongoose.Types.ObjectId[];
  status: "ACTIVE" | "INACTIVE";
  createdAt: Date;
  updatedAt: Date;
}

const TeamSchema = new Schema<ITeam>(
  {
    organizationId: { type: Schema.Types.ObjectId, ref: "Organization", required: true, index: true },
    departmentId: { type: Schema.Types.ObjectId, ref: "Department", required: true, index: true },
    name: { type: String, required: true, trim: true },
    code: { type: String, required: true, uppercase: true, trim: true },
    description: { type: String },
    teamLeadId: { type: Schema.Types.ObjectId, ref: "Employee" },
    memberIds: [{ type: Schema.Types.ObjectId, ref: "Employee" }],
    status: { type: String, enum: ["ACTIVE", "INACTIVE"], default: "ACTIVE" },
  },
  { timestamps: true }
);

TeamSchema.index({ organizationId: 1, code: 1 }, { unique: true });

export const Team: Model<ITeam> = mongoose.model<ITeam>("Team", TeamSchema);
`);

// 6. Designation.ts
writeModel("Designation.ts", `
import mongoose, { Schema, Document, Model } from "mongoose";

export interface IDesignation extends Document {
  organizationId: mongoose.Types.ObjectId;
  departmentId?: mongoose.Types.ObjectId;
  title: string;
  code: string;
  jobLevel: "L1" | "L2" | "L3" | "L4" | "L5" | "L6" | "L7" | "EXEC";
  minSalary: number;
  maxSalary: number;
  responsibilities: string[];
  competencies: string[];
  status: "ACTIVE" | "INACTIVE";
  createdAt: Date;
  updatedAt: Date;
}

const DesignationSchema = new Schema<IDesignation>(
  {
    organizationId: { type: Schema.Types.ObjectId, ref: "Organization", required: true, index: true },
    departmentId: { type: Schema.Types.ObjectId, ref: "Department" },
    title: { type: String, required: true, trim: true },
    code: { type: String, required: true, uppercase: true, trim: true },
    jobLevel: { type: String, enum: ["L1", "L2", "L3", "L4", "L5", "L6", "L7", "EXEC"], default: "L3" },
    minSalary: { type: Number, default: 0 },
    maxSalary: { type: Number, default: 0 },
    responsibilities: [{ type: String }],
    competencies: [{ type: String }],
    status: { type: String, enum: ["ACTIVE", "INACTIVE"], default: "ACTIVE" },
  },
  { timestamps: true }
);

DesignationSchema.index({ organizationId: 1, code: 1 }, { unique: true });

export const Designation: Model<IDesignation> = mongoose.model<IDesignation>("Designation", DesignationSchema);
`);

// 7. Employee.ts
writeModel("Employee.ts", `
import mongoose, { Schema, Document, Model } from "mongoose";

export interface IEmployee extends Document {
  organizationId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  departmentId?: mongoose.Types.ObjectId;
  designationId?: mongoose.Types.ObjectId;
  teamId?: mongoose.Types.ObjectId;
  managerId?: mongoose.Types.ObjectId;
  userId?: mongoose.Types.ObjectId;
  employeeCode: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  avatarUrl?: string;
  dateOfBirth?: Date;
  gender?: "MALE" | "FEMALE" | "NON_BINARY" | "PREFER_NOT_TO_SAY";
  maritalStatus?: "SINGLE" | "MARRIED" | "DIVORCED" | "WIDOWED";
  nationality?: string;
  address: {
    street: string;
    city: string;
    state: string;
    country: string;
    postalCode: string;
  };
  emergencyContact: {
    name: string;
    relationship: string;
    phone: string;
    email?: string;
  };
  joiningDate: Date;
  confirmationDate?: Date;
  probationEndDate?: Date;
  employmentType: "FULL_TIME" | "PART_TIME" | "CONTRACT" | "INTERN";
  employmentStatus: "ACTIVE" | "PROBATION" | "NOTICE_PERIOD" | "ON_LEAVE" | "SUSPENDED" | "RESIGNED" | "TERMINATED" | "RETIRED";
  workSchedule: {
    shiftId?: mongoose.Types.ObjectId;
    weeklyOffDays: string[]; // ["Saturday", "Sunday"]
  };
  bankDetails: {
    bankName: string;
    accountName: string;
    accountNumber: string;
    routingOrIfsc: string;
    ibanOrSwift?: string;
  };
  taxDetails: {
    taxIdentificationNumber: string;
    ssnOrPan: string;
  };
  skills: string[];
  certifications: { name: string; issuingOrg: string; issueDate: Date; expiryDate?: Date; credentialId?: string }[];
  education: { institution: string; degree: string; fieldOfStudy: string; startYear: number; endYear: number }[];
  experience: { company: string; role: string; startDate: Date; endDate?: Date; description?: string }[];
  createdAt: Date;
  updatedAt: Date;
}

const EmployeeSchema = new Schema<IEmployee>(
  {
    organizationId: { type: Schema.Types.ObjectId, ref: "Organization", required: true, index: true },
    branchId: { type: Schema.Types.ObjectId, ref: "Branch" },
    departmentId: { type: Schema.Types.ObjectId, ref: "Department", index: true },
    designationId: { type: Schema.Types.ObjectId, ref: "Designation" },
    teamId: { type: Schema.Types.ObjectId, ref: "Team" },
    managerId: { type: Schema.Types.ObjectId, ref: "Employee", index: true },
    userId: { type: Schema.Types.ObjectId, ref: "User", index: true },
    employeeCode: { type: String, required: true, uppercase: true, trim: true },
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String },
    avatarUrl: { type: String },
    dateOfBirth: { type: Date },
    gender: { type: String, enum: ["MALE", "FEMALE", "NON_BINARY", "PREFER_NOT_TO_SAY"], default: "PREFER_NOT_TO_SAY" },
    maritalStatus: { type: String, enum: ["SINGLE", "MARRIED", "DIVORCED", "WIDOWED"], default: "SINGLE" },
    nationality: { type: String },
    address: {
      street: { type: String, default: "" },
      city: { type: String, default: "" },
      state: { type: String, default: "" },
      country: { type: String, default: "" },
      postalCode: { type: String, default: "" },
    },
    emergencyContact: {
      name: { type: String, default: "" },
      relationship: { type: String, default: "" },
      phone: { type: String, default: "" },
      email: { type: String },
    },
    joiningDate: { type: Date, required: true },
    confirmationDate: { type: Date },
    probationEndDate: { type: Date },
    employmentType: { type: String, enum: ["FULL_TIME", "PART_TIME", "CONTRACT", "INTERN"], default: "FULL_TIME" },
    employmentStatus: {
      type: String,
      enum: ["ACTIVE", "PROBATION", "NOTICE_PERIOD", "ON_LEAVE", "SUSPENDED", "RESIGNED", "TERMINATED", "RETIRED"],
      default: "ACTIVE",
      index: true,
    },
    workSchedule: {
      shiftId: { type: Schema.Types.ObjectId, ref: "Shift" },
      weeklyOffDays: { type: [String], default: ["Saturday", "Sunday"] },
    },
    bankDetails: {
      bankName: { type: String, default: "" },
      accountName: { type: String, default: "" },
      accountNumber: { type: String, default: "" },
      routingOrIfsc: { type: String, default: "" },
      ibanOrSwift: { type: String },
    },
    taxDetails: {
      taxIdentificationNumber: { type: String, default: "" },
      ssnOrPan: { type: String, default: "" },
    },
    skills: [{ type: String }],
    certifications: [
      {
        name: { type: String, required: true },
        issuingOrg: { type: String, required: true },
        issueDate: { type: Date, required: true },
        expiryDate: { type: Date },
        credentialId: { type: String },
      },
    ],
    education: [
      {
        institution: { type: String, required: true },
        degree: { type: String, required: true },
        fieldOfStudy: { type: String, required: true },
        startYear: { type: Number, required: true },
        endYear: { type: Number, required: true },
      },
    ],
    experience: [
      {
        company: { type: String, required: true },
        role: { type: String, required: true },
        startDate: { type: Date, required: true },
        endDate: { type: Date },
        description: { type: String },
      },
    ],
  },
  { timestamps: true }
);

EmployeeSchema.index({ organizationId: 1, employeeCode: 1 }, { unique: true });
EmployeeSchema.index({ organizationId: 1, email: 1 }, { unique: true });

EmployeeSchema.virtual("fullName").get(function (this: IEmployee) {
  return \`\${this.firstName} \${this.lastName}\`;
});

export const Employee: Model<IEmployee> = mongoose.model<IEmployee>("Employee", EmployeeSchema);
`);

console.log("Batch 1 of models created.");
