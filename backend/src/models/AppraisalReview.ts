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
