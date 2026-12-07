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
