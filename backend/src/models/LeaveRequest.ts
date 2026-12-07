import mongoose, { Schema, Document, Model } from "mongoose";

export interface ILeaveRequest extends Document {
  organizationId: mongoose.Types.ObjectId;
  employeeId: mongoose.Types.ObjectId;
  leaveTypeId: mongoose.Types.ObjectId;
  startDate: Date;
  endDate: Date;
  totalDays: number;
  reason: string;
  attachmentUrl?: string;
  status: "PENDING" | "MANAGER_APPROVED" | "HR_APPROVED" | "APPROVED" | "REJECTED" | "CANCELLED";
  managerId?: mongoose.Types.ObjectId;
  managerComment?: string;
  managerActionAt?: Date;
  hrId?: mongoose.Types.ObjectId;
  hrComment?: string;
  hrActionAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const LeaveRequestSchema = new Schema<ILeaveRequest>(
  {
    organizationId: { type: Schema.Types.ObjectId, ref: "Organization", required: true, index: true },
    employeeId: { type: Schema.Types.ObjectId, ref: "Employee", required: true, index: true },
    leaveTypeId: { type: Schema.Types.ObjectId, ref: "LeaveType", required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    totalDays: { type: Number, required: true, min: 0.5 },
    reason: { type: String, required: true },
    attachmentUrl: { type: String },
    status: {
      type: String,
      enum: ["PENDING", "MANAGER_APPROVED", "HR_APPROVED", "APPROVED", "REJECTED", "CANCELLED"],
      default: "PENDING",
      index: true,
    },
    managerId: { type: Schema.Types.ObjectId, ref: "Employee" },
    managerComment: { type: String },
    managerActionAt: { type: Date },
    hrId: { type: Schema.Types.ObjectId, ref: "Employee" },
    hrComment: { type: String },
    hrActionAt: { type: Date },
  },
  { timestamps: true }
);

export const LeaveRequest: Model<ILeaveRequest> = mongoose.model<ILeaveRequest>("LeaveRequest", LeaveRequestSchema);
