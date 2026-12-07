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
  return `${this.firstName} ${this.lastName}`;
});

export const Employee: Model<IEmployee> = mongoose.model<IEmployee>("Employee", EmployeeSchema);
