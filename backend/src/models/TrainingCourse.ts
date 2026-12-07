import mongoose, { Schema, Document, Model } from "mongoose";

export interface ITrainingCourse extends Document {
  organizationId: mongoose.Types.ObjectId;
  title: string;
  code: string;
  category: "TECHNICAL" | "LEADERSHIP" | "COMPLIANCE" | "SOFT_SKILLS" | "SECURITY";
  trainerName: string;
  description: string;
  durationHours: number;
  capacity: number;
  startDate: Date;
  endDate: Date;
  mode: "ONLINE" | "IN_PERSON" | "HYBRID";
  meetingOrVenueUrl?: string;
  status: "UPCOMING" | "ONGOING" | "COMPLETED" | "CANCELLED";
  createdAt: Date;
  updatedAt: Date;
}

const TrainingCourseSchema = new Schema<ITrainingCourse>(
  {
    organizationId: { type: Schema.Types.ObjectId, ref: "Organization", required: true, index: true },
    title: { type: String, required: true, trim: true },
    code: { type: String, required: true, uppercase: true, trim: true },
    category: { type: String, enum: ["TECHNICAL", "LEADERSHIP", "COMPLIANCE", "SOFT_SKILLS", "SECURITY"], default: "TECHNICAL" },
    trainerName: { type: String, required: true },
    description: { type: String, required: true },
    durationHours: { type: Number, default: 8 },
    capacity: { type: Number, default: 30 },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    mode: { type: String, enum: ["ONLINE", "IN_PERSON", "HYBRID"], default: "ONLINE" },
    meetingOrVenueUrl: { type: String },
    status: { type: String, enum: ["UPCOMING", "ONGOING", "COMPLETED", "CANCELLED"], default: "UPCOMING" },
  },
  { timestamps: true }
);

TrainingCourseSchema.index({ organizationId: 1, code: 1 }, { unique: true });

export const TrainingCourse: Model<ITrainingCourse> = mongoose.model<ITrainingCourse>("TrainingCourse", TrainingCourseSchema);
