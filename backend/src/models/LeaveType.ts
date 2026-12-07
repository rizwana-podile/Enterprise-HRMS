import mongoose, { Schema, Document, Model } from "mongoose";

export interface ILeaveType extends Document {
  organizationId: mongoose.Types.ObjectId;
  name: string;
  code: string;
  defaultDaysPerYear: number;
  isCarryForward: boolean;
  maxCarryForwardDays: number;
  isPaid: boolean;
  requiresProof: boolean;
  applicableGender: "ALL" | "MALE" | "FEMALE";
  description?: string;
  status: "ACTIVE" | "INACTIVE";
  createdAt: Date;
  updatedAt: Date;
}

const LeaveTypeSchema = new Schema<ILeaveType>(
  {
    organizationId: { type: Schema.Types.ObjectId, ref: "Organization", required: true, index: true },
    name: { type: String, required: true, trim: true },
    code: { type: String, required: true, uppercase: true, trim: true },
    defaultDaysPerYear: { type: Number, required: true, default: 12 },
    isCarryForward: { type: Boolean, default: true },
    maxCarryForwardDays: { type: Number, default: 5 },
    isPaid: { type: Boolean, default: true },
    requiresProof: { type: Boolean, default: false },
    applicableGender: { type: String, enum: ["ALL", "MALE", "FEMALE"], default: "ALL" },
    description: { type: String },
    status: { type: String, enum: ["ACTIVE", "INACTIVE"], default: "ACTIVE" },
  },
  { timestamps: true }
);

LeaveTypeSchema.index({ organizationId: 1, code: 1 }, { unique: true });

export const LeaveType: Model<ILeaveType> = mongoose.model<ILeaveType>("LeaveType", LeaveTypeSchema);
