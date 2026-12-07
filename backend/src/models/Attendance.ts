import mongoose, { Schema, Document, Model } from "mongoose";

export interface IAttendance extends Document {
  organizationId: mongoose.Types.ObjectId;
  employeeId: mongoose.Types.ObjectId;
  date: Date; // Normalized to YYYY-MM-DD 00:00:00
  checkIn: Date;
  checkOut?: Date;
  shiftId?: mongoose.Types.ObjectId;
  breaks: { startTime: Date; endTime?: Date; durationMinutes?: number; reason?: string }[];
  totalWorkMinutes: number;
  totalWorkHours: number;
  status: "PRESENT" | "HALF_DAY" | "ABSENT" | "ON_LEAVE";
  isLate: boolean;
  lateMinutes: number;
  isEarlyDeparture: boolean;
  earlyDepartureMinutes: number;
  isOvertime: boolean;
  overtimeMinutes: number;
  checkInIp?: string;
  checkOutIp?: string;
  checkInNotes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const AttendanceSchema = new Schema<IAttendance>(
  {
    organizationId: { type: Schema.Types.ObjectId, ref: "Organization", required: true, index: true },
    employeeId: { type: Schema.Types.ObjectId, ref: "Employee", required: true, index: true },
    date: { type: Date, required: true, index: true },
    checkIn: { type: Date, required: true },
    checkOut: { type: Date },
    shiftId: { type: Schema.Types.ObjectId, ref: "Shift" },
    breaks: [
      {
        startTime: { type: Date, required: true },
        endTime: { type: Date },
        durationMinutes: { type: Number, default: 0 },
        reason: { type: String },
      },
    ],
    totalWorkMinutes: { type: Number, default: 0 },
    totalWorkHours: { type: Number, default: 0 },
    status: { type: String, enum: ["PRESENT", "HALF_DAY", "ABSENT", "ON_LEAVE"], default: "PRESENT" },
    isLate: { type: Boolean, default: false },
    lateMinutes: { type: Number, default: 0 },
    isEarlyDeparture: { type: Boolean, default: false },
    earlyDepartureMinutes: { type: Number, default: 0 },
    isOvertime: { type: Boolean, default: false },
    overtimeMinutes: { type: Number, default: 0 },
    checkInIp: { type: String },
    checkOutIp: { type: String },
    checkInNotes: { type: String },
  },
  { timestamps: true }
);

AttendanceSchema.index({ organizationId: 1, employeeId: 1, date: 1 }, { unique: true });

export const Attendance: Model<IAttendance> = mongoose.model<IAttendance>("Attendance", AttendanceSchema);
