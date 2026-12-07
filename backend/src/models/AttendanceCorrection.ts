import mongoose, { Schema, Document, Model } from "mongoose";

export interface IAttendanceCorrection extends Document {
  organizationId: mongoose.Types.ObjectId;
  employeeId: mongoose.Types.ObjectId;
  attendanceId?: mongoose.Types.ObjectId;
  date: Date;
  requestedCheckIn: Date;
  requestedCheckOut: Date;
  reason: string;
  status: "PENDING" | "APPROVED" | "REJECTED";
  reviewedBy?: mongoose.Types.ObjectId;
  reviewedAt?: Date;
  reviewerComment?: string;
  createdAt: Date;
  updatedAt: Date;
}

const AttendanceCorrectionSchema = new Schema<IAttendanceCorrection>(
  {
    organizationId: { type: Schema.Types.ObjectId, ref: "Organization", required: true, index: true },
    employeeId: { type: Schema.Types.ObjectId, ref: "Employee", required: true, index: true },
    attendanceId: { type: Schema.Types.ObjectId, ref: "Attendance" },
    date: { type: Date, required: true },
    requestedCheckIn: { type: Date, required: true },
    requestedCheckOut: { type: Date, required: true },
    reason: { type: String, required: true },
    status: { type: String, enum: ["PENDING", "APPROVED", "REJECTED"], default: "PENDING", index: true },
    reviewedBy: { type: Schema.Types.ObjectId, ref: "Employee" },
    reviewedAt: { type: Date },
    reviewerComment: { type: String },
  },
  { timestamps: true }
);

export const AttendanceCorrection: Model<IAttendanceCorrection> = mongoose.model<IAttendanceCorrection>(
  "AttendanceCorrection",
  AttendanceCorrectionSchema
);
