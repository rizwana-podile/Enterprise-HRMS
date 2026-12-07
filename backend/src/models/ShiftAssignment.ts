import mongoose, { Schema, Document, Model } from "mongoose";

export interface IShiftAssignment extends Document {
  organizationId: mongoose.Types.ObjectId;
  employeeId: mongoose.Types.ObjectId;
  shiftId: mongoose.Types.ObjectId;
  startDate: Date;
  endDate: Date;
  status: "SCHEDULED" | "ACTIVE" | "COMPLETED";
  createdAt: Date;
  updatedAt: Date;
}

const ShiftAssignmentSchema = new Schema<IShiftAssignment>(
  {
    organizationId: { type: Schema.Types.ObjectId, ref: "Organization", required: true, index: true },
    employeeId: { type: Schema.Types.ObjectId, ref: "Employee", required: true, index: true },
    shiftId: { type: Schema.Types.ObjectId, ref: "Shift", required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    status: { type: String, enum: ["SCHEDULED", "ACTIVE", "COMPLETED"], default: "ACTIVE" },
  },
  { timestamps: true }
);

export const ShiftAssignment: Model<IShiftAssignment> = mongoose.model<IShiftAssignment>("ShiftAssignment", ShiftAssignmentSchema);
