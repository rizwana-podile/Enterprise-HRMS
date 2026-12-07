import mongoose, { Schema, Document, Model } from "mongoose";

export interface IShiftSwapRequest extends Document {
  organizationId: mongoose.Types.ObjectId;
  requesterEmployeeId: mongoose.Types.ObjectId;
  targetEmployeeId: mongoose.Types.ObjectId;
  requesterShiftId: mongoose.Types.ObjectId;
  targetShiftId: mongoose.Types.ObjectId;
  swapDate: Date;
  reason: string;
  status: "PENDING_PEER" | "PENDING_MANAGER" | "APPROVED" | "REJECTED" | "CANCELLED";
  managerId?: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const ShiftSwapRequestSchema = new Schema<IShiftSwapRequest>(
  {
    organizationId: { type: Schema.Types.ObjectId, ref: "Organization", required: true, index: true },
    requesterEmployeeId: { type: Schema.Types.ObjectId, ref: "Employee", required: true, index: true },
    targetEmployeeId: { type: Schema.Types.ObjectId, ref: "Employee", required: true, index: true },
    requesterShiftId: { type: Schema.Types.ObjectId, ref: "Shift", required: true },
    targetShiftId: { type: Schema.Types.ObjectId, ref: "Shift", required: true },
    swapDate: { type: Date, required: true },
    reason: { type: String, required: true },
    status: {
      type: String,
      enum: ["PENDING_PEER", "PENDING_MANAGER", "APPROVED", "REJECTED", "CANCELLED"],
      default: "PENDING_PEER",
    },
    managerId: { type: Schema.Types.ObjectId, ref: "Employee" },
  },
  { timestamps: true }
);

export const ShiftSwapRequest: Model<IShiftSwapRequest> = mongoose.model<IShiftSwapRequest>("ShiftSwapRequest", ShiftSwapRequestSchema);
