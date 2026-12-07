import mongoose, { Schema, Document, Model } from "mongoose";

export interface ITrainingEnrollment extends Document {
  organizationId: mongoose.Types.ObjectId;
  courseId: mongoose.Types.ObjectId;
  employeeId: mongoose.Types.ObjectId;
  enrolledDate: Date;
  attendancePercentage: number;
  score?: number;
  status: "ENROLLED" | "IN_PROGRESS" | "COMPLETED" | "DROPPED";
  certificateUrl?: string;
  feedback?: string;
  createdAt: Date;
  updatedAt: Date;
}

const TrainingEnrollmentSchema = new Schema<ITrainingEnrollment>(
  {
    organizationId: { type: Schema.Types.ObjectId, ref: "Organization", required: true, index: true },
    courseId: { type: Schema.Types.ObjectId, ref: "TrainingCourse", required: true, index: true },
    employeeId: { type: Schema.Types.ObjectId, ref: "Employee", required: true, index: true },
    enrolledDate: { type: Date, default: Date.now },
    attendancePercentage: { type: Number, default: 0 },
    score: { type: Number },
    status: { type: String, enum: ["ENROLLED", "IN_PROGRESS", "COMPLETED", "DROPPED"], default: "ENROLLED" },
    certificateUrl: { type: String },
    feedback: { type: String },
  },
  { timestamps: true }
);

TrainingEnrollmentSchema.index({ organizationId: 1, courseId: 1, employeeId: 1 }, { unique: true });

export const TrainingEnrollment: Model<ITrainingEnrollment> = mongoose.model<ITrainingEnrollment>("TrainingEnrollment", TrainingEnrollmentSchema);
