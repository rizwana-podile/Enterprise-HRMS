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
