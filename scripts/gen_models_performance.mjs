import { writeModel } from "./model_writer.mjs";

writeModel("PerformanceCycle.ts", `
import mongoose, { Schema, Document, Model } from "mongoose";

export interface IPerformanceCycle extends Document {
  organizationId: mongoose.Types.ObjectId;
  title: string;
  year: number;
  period: "ANNUAL" | "H1" | "H2" | "Q1" | "Q2" | "Q3" | "Q4";
  startDate: Date;
  endDate: Date;
  status: "PLANNED" | "ACTIVE" | "REVIEW_IN_PROGRESS" | "COMPLETED";
  description?: string;
  createdAt: Date;
  updatedAt: Date;
}

const PerformanceCycleSchema = new Schema<IPerformanceCycle>(
  {
    organizationId: { type: Schema.Types.ObjectId, ref: "Organization", required: true, index: true },
    title: { type: String, required: true, trim: true },
    year: { type: Number, required: true },
    period: { type: String, enum: ["ANNUAL", "H1", "H2", "Q1", "Q2", "Q3", "Q4"], default: "ANNUAL" },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    status: { type: String, enum: ["PLANNED", "ACTIVE", "REVIEW_IN_PROGRESS", "COMPLETED"], default: "ACTIVE" },
    description: { type: String },
  },
  { timestamps: true }
);

export const PerformanceCycle: Model<IPerformanceCycle> = mongoose.model<IPerformanceCycle>("PerformanceCycle", PerformanceCycleSchema);
`);

writeModel("Goal.ts", `
import mongoose, { Schema, Document, Model } from "mongoose";

export interface IGoal extends Document {
  organizationId: mongoose.Types.ObjectId;
  employeeId: mongoose.Types.ObjectId;
  performanceCycleId?: mongoose.Types.ObjectId;
  title: string;
  description: string;
  category: "COMPANY" | "DEPARTMENT" | "INDIVIDUAL";
  metricType: "PERCENTAGE" | "NUMERIC" | "BOOLEAN";
  targetValue: number;
  currentValue: number;
  weightage: number;
  dueDate: Date;
  status: "NOT_STARTED" | "IN_PROGRESS" | "ACHIEVED" | "BEHIND";
  managerFeedback?: string;
  createdAt: Date;
  updatedAt: Date;
}

const GoalSchema = new Schema<IGoal>(
  {
    organizationId: { type: Schema.Types.ObjectId, ref: "Organization", required: true, index: true },
    employeeId: { type: Schema.Types.ObjectId, ref: "Employee", required: true, index: true },
    performanceCycleId: { type: Schema.Types.ObjectId, ref: "PerformanceCycle" },
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    category: { type: String, enum: ["COMPANY", "DEPARTMENT", "INDIVIDUAL"], default: "INDIVIDUAL" },
    metricType: { type: String, enum: ["PERCENTAGE", "NUMERIC", "BOOLEAN"], default: "PERCENTAGE" },
    targetValue: { type: Number, default: 100 },
    currentValue: { type: Number, default: 0 },
    weightage: { type: Number, default: 20 },
    dueDate: { type: Date, required: true },
    status: { type: String, enum: ["NOT_STARTED", "IN_PROGRESS", "ACHIEVED", "BEHIND"], default: "NOT_STARTED" },
    managerFeedback: { type: String },
  },
  { timestamps: true }
);

export const Goal: Model<IGoal> = mongoose.model<IGoal>("Goal", GoalSchema);
`);

writeModel("AppraisalReview.ts", `
import mongoose, { Schema, Document, Model } from "mongoose";

export interface IAppraisalReview extends Document {
  organizationId: mongoose.Types.ObjectId;
  employeeId: mongoose.Types.ObjectId;
  performanceCycleId: mongoose.Types.ObjectId;
  reviewerId: mongoose.Types.ObjectId;
  reviewerRole: "SELF" | "MANAGER" | "PEER";
  competencyRatings: {
    competency: string;
    rating: number;
    comment?: string;
  }[];
  overallRating: number;
  strengthsSummary: string;
  improvementsSummary: string;
  recommendedPromotion?: boolean;
  recommendedIncrementPercentage?: number;
  status: "DRAFT" | "SUBMITTED" | "FINALIZED";
  submittedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const AppraisalReviewSchema = new Schema<IAppraisalReview>(
  {
    organizationId: { type: Schema.Types.ObjectId, ref: "Organization", required: true, index: true },
    employeeId: { type: Schema.Types.ObjectId, ref: "Employee", required: true, index: true },
    performanceCycleId: { type: Schema.Types.ObjectId, ref: "PerformanceCycle", required: true },
    reviewerId: { type: Schema.Types.ObjectId, ref: "Employee", required: true },
    reviewerRole: { type: String, enum: ["SELF", "MANAGER", "PEER"], required: true },
    competencyRatings: [
      {
        competency: { type: String, required: true },
        rating: { type: Number, required: true, min: 1, max: 5 },
        comment: { type: String },
      },
    ],
    overallRating: { type: Number, default: 3, min: 1, max: 5 },
    strengthsSummary: { type: String, default: "" },
    improvementsSummary: { type: String, default: "" },
    recommendedPromotion: { type: Boolean, default: false },
    recommendedIncrementPercentage: { type: Number, default: 0 },
    status: { type: String, enum: ["DRAFT", "SUBMITTED", "FINALIZED"], default: "DRAFT" },
    submittedAt: { type: Date },
  },
  { timestamps: true }
);

export const AppraisalReview: Model<IAppraisalReview> = mongoose.model<IAppraisalReview>("AppraisalReview", AppraisalReviewSchema);
`);

writeModel("TrainingCourse.ts", `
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
`);

writeModel("TrainingEnrollment.ts", `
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
`);
