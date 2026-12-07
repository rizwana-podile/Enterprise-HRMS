import mongoose, { Schema, Document, Model } from "mongoose";

export interface IJobRequisition extends Document {
  organizationId: mongoose.Types.ObjectId;
  departmentId: mongoose.Types.ObjectId;
  designationId?: mongoose.Types.ObjectId;
  requisitionCode: string;
  title: string;
  description: string;
  requirements: string[];
  skillsRequired: string[];
  experienceYearsMin: number;
  experienceYearsMax: number;
  minSalary: number;
  maxSalary: number;
  currency: string;
  locationType: "ON_SITE" | "REMOTE" | "HYBRID";
  locationCity?: string;
  employmentType: "FULL_TIME" | "PART_TIME" | "CONTRACT" | "INTERN";
  openingsCount: number;
  hiredCount: number;
  status: "DRAFT" | "PUBLISHED" | "CLOSED" | "CANCELLED";
  postedDate?: Date;
  closingDate?: Date;
  hiringManagerId?: mongoose.Types.ObjectId;
  recruiterId?: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const JobRequisitionSchema = new Schema<IJobRequisition>(
  {
    organizationId: { type: Schema.Types.ObjectId, ref: "Organization", required: true, index: true },
    departmentId: { type: Schema.Types.ObjectId, ref: "Department", required: true, index: true },
    designationId: { type: Schema.Types.ObjectId, ref: "Designation" },
    requisitionCode: { type: String, required: true, uppercase: true, trim: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    requirements: [{ type: String }],
    skillsRequired: [{ type: String }],
    experienceYearsMin: { type: Number, default: 0 },
    experienceYearsMax: { type: Number, default: 10 },
    minSalary: { type: Number, default: 0 },
    maxSalary: { type: Number, default: 0 },
    currency: { type: String, default: "USD" },
    locationType: { type: String, enum: ["ON_SITE", "REMOTE", "HYBRID"], default: "HYBRID" },
    locationCity: { type: String },
    employmentType: { type: String, enum: ["FULL_TIME", "PART_TIME", "CONTRACT", "INTERN"], default: "FULL_TIME" },
    openingsCount: { type: Number, default: 1 },
    hiredCount: { type: Number, default: 0 },
    status: { type: String, enum: ["DRAFT", "PUBLISHED", "CLOSED", "CANCELLED"], default: "DRAFT", index: true },
    postedDate: { type: Date },
    closingDate: { type: Date },
    hiringManagerId: { type: Schema.Types.ObjectId, ref: "Employee" },
    recruiterId: { type: Schema.Types.ObjectId, ref: "Employee" },
  },
  { timestamps: true }
);

JobRequisitionSchema.index({ organizationId: 1, requisitionCode: 1 }, { unique: true });

export const JobRequisition: Model<IJobRequisition> = mongoose.model<IJobRequisition>("JobRequisition", JobRequisitionSchema);
