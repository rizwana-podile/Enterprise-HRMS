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
