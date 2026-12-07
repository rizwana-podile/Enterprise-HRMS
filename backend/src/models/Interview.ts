import mongoose, { Schema, Document, Model } from "mongoose";

export interface IInterview extends Document {
  organizationId: mongoose.Types.ObjectId;
  candidateId: mongoose.Types.ObjectId;
  jobRequisitionId: mongoose.Types.ObjectId;
  roundName: string; // "Initial Screen", "Technical Round 1", "System Design", "HR Cultural Fit"
  interviewerIds: mongoose.Types.ObjectId[];
  scheduledAt: Date;
  durationMinutes: number;
  meetingLink?: string;
  location?: string;
  status: "SCHEDULED" | "COMPLETED" | "CANCELLED" | "NO_SHOW";
  feedback?: {
    technicalScore: number; // 1-5
    communicationScore: number;
    problemSolvingScore: number;
    culturalFitScore: number;
    summaryNotes: string;
    recommendation: "STRONG_HIRE" | "HIRE" | "HOLD" | "NO_HIRE";
    submittedAt: Date;
  };
  createdAt: Date;
  updatedAt: Date;
}

const InterviewSchema = new Schema<IInterview>(
  {
    organizationId: { type: Schema.Types.ObjectId, ref: "Organization", required: true, index: true },
    candidateId: { type: Schema.Types.ObjectId, ref: "Candidate", required: true, index: true },
    jobRequisitionId: { type: Schema.Types.ObjectId, ref: "JobRequisition", required: true, index: true },
    roundName: { type: String, required: true },
    interviewerIds: [{ type: Schema.Types.ObjectId, ref: "Employee" }],
    scheduledAt: { type: Date, required: true, index: true },
    durationMinutes: { type: Number, default: 45 },
    meetingLink: { type: String },
    location: { type: String },
    status: { type: String, enum: ["SCHEDULED", "COMPLETED", "CANCELLED", "NO_SHOW"], default: "SCHEDULED" },
    feedback: {
      technicalScore: { type: Number, min: 1, max: 5 },
      communicationScore: { type: Number, min: 1, max: 5 },
      problemSolvingScore: { type: Number, min: 1, max: 5 },
      culturalFitScore: { type: Number, min: 1, max: 5 },
      summaryNotes: { type: String },
      recommendation: { type: String, enum: ["STRONG_HIRE", "HIRE", "HOLD", "NO_HIRE"] },
      submittedAt: { type: Date },
    },
  },
  { timestamps: true }
);

export const Interview: Model<IInterview> = mongoose.model<IInterview>("Interview", InterviewSchema);
