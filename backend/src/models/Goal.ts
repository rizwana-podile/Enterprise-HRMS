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
