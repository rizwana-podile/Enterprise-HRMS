import mongoose, { Schema, Document, Model } from "mongoose";

export type CandidateStage =
  | "APPLIED"
  | "SCREENING"
  | "SHORTLISTED"
  | "INTERVIEW"
  | "TECHNICAL_ROUND"
  | "HR_ROUND"
  | "OFFER"
  | "HIRED"
  | "REJECTED";

export interface ICandidate extends Document {
  organizationId: mongoose.Types.ObjectId;
  jobRequisitionId: mongoose.Types.ObjectId;
  candidateCode: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  resumeUrl?: string;
  portfolioUrl?: string;
  linkedInUrl?: string;
  skills: string[];
  experienceYears: number;
  currentCompany?: string;
  currentDesignation?: string;
  currentCtc?: number;
  expectedCtc?: number;
  noticePeriodDays?: number;
  stage: CandidateStage;
  source: string; // "WEBSITE", "LINKEDIN", "REFERRAL", "AGENCY"
  rating?: number; // 1-5
  rejectionReason?: string;
  hiredEmployeeId?: mongoose.Types.ObjectId;
  appliedDate: Date;
  notes: { author: string; content: string; createdAt: Date }[];
  createdAt: Date;
  updatedAt: Date;
}

const CandidateSchema = new Schema<ICandidate>(
  {
    organizationId: { type: Schema.Types.ObjectId, ref: "Organization", required: true, index: true },
    jobRequisitionId: { type: Schema.Types.ObjectId, ref: "JobRequisition", required: true, index: true },
    candidateCode: { type: String, required: true, uppercase: true, trim: true },
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, required: true },
    resumeUrl: { type: String },
    portfolioUrl: { type: String },
    linkedInUrl: { type: String },
    skills: [{ type: String }],
    experienceYears: { type: Number, default: 0 },
    currentCompany: { type: String },
    currentDesignation: { type: String },
    currentCtc: { type: Number },
    expectedCtc: { type: Number },
    noticePeriodDays: { type: Number, default: 30 },
    stage: {
      type: String,
      enum: ["APPLIED", "SCREENING", "SHORTLISTED", "INTERVIEW", "TECHNICAL_ROUND", "HR_ROUND", "OFFER", "HIRED", "REJECTED"],
      default: "APPLIED",
      index: true,
    },
    source: { type: String, default: "WEBSITE" },
    rating: { type: Number, min: 1, max: 5 },
    rejectionReason: { type: String },
    hiredEmployeeId: { type: Schema.Types.ObjectId, ref: "Employee" },
    appliedDate: { type: Date, default: Date.now },
    notes: [
      {
        author: { type: String, required: true },
        content: { type: String, required: true },
        createdAt: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true }
);

CandidateSchema.index({ organizationId: 1, candidateCode: 1 }, { unique: true });

CandidateSchema.virtual("fullName").get(function (this: ICandidate) {
  return `${this.firstName} ${this.lastName}`;
});

export const Candidate: Model<ICandidate> = mongoose.model<ICandidate>("Candidate", CandidateSchema);
