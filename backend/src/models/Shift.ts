import mongoose, { Schema, Document, Model } from "mongoose";

export interface IShift extends Document {
  organizationId: mongoose.Types.ObjectId;
  name: string;
  code: string;
  startTime: string; // "09:00"
  endTime: string;   // "18:00"
  graceMinutes: number;
  breakDurationMinutes: number;
  isNightShift: boolean;
  differentialAllowance: number;
  description?: string;
  status: "ACTIVE" | "INACTIVE";
  createdAt: Date;
  updatedAt: Date;
}

const ShiftSchema = new Schema<IShift>(
  {
    organizationId: { type: Schema.Types.ObjectId, ref: "Organization", required: true, index: true },
    name: { type: String, required: true, trim: true },
    code: { type: String, required: true, uppercase: true, trim: true },
    startTime: { type: String, required: true },
    endTime: { type: String, required: true },
    graceMinutes: { type: Number, default: 15 },
    breakDurationMinutes: { type: Number, default: 60 },
    isNightShift: { type: Boolean, default: false },
    differentialAllowance: { type: Number, default: 0 },
    description: { type: String },
    status: { type: String, enum: ["ACTIVE", "INACTIVE"], default: "ACTIVE" },
  },
  { timestamps: true }
);

ShiftSchema.index({ organizationId: 1, code: 1 }, { unique: true });

export const Shift: Model<IShift> = mongoose.model<IShift>("Shift", ShiftSchema);
