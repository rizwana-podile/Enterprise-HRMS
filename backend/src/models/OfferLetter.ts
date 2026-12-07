import mongoose, { Schema, Document, Model } from "mongoose";

export interface IOfferLetter extends Document {
  organizationId: mongoose.Types.ObjectId;
  candidateId: mongoose.Types.ObjectId;
  jobRequisitionId: mongoose.Types.ObjectId;
  designationId: mongoose.Types.ObjectId;
  departmentId: mongoose.Types.ObjectId;
  annualCtc: number;
  currency: string;
  proposedJoiningDate: Date;
  expiryDate: Date;
  benefitsDescription: string;
  termsAndConditions: string;
  status: "DRAFT" | "SENT" | "ACCEPTED" | "REJECTED" | "EXPIRED";
  sentAt?: Date;
  decisionAt?: Date;
  offerLetterUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

const OfferLetterSchema = new Schema<IOfferLetter>(
  {
    organizationId: { type: Schema.Types.ObjectId, ref: "Organization", required: true, index: true },
    candidateId: { type: Schema.Types.ObjectId, ref: "Candidate", required: true, index: true },
    jobRequisitionId: { type: Schema.Types.ObjectId, ref: "JobRequisition", required: true },
    designationId: { type: Schema.Types.ObjectId, ref: "Designation", required: true },
    departmentId: { type: Schema.Types.ObjectId, ref: "Department", required: true },
    annualCtc: { type: Number, required: true },
    currency: { type: String, default: "USD" },
    proposedJoiningDate: { type: Date, required: true },
    expiryDate: { type: Date, required: true },
    benefitsDescription: { type: String, default: "" },
    termsAndConditions: { type: String, default: "" },
    status: { type: String, enum: ["DRAFT", "SENT", "ACCEPTED", "REJECTED", "EXPIRED"], default: "DRAFT" },
    sentAt: { type: Date },
    decisionAt: { type: Date },
    offerLetterUrl: { type: String },
  },
  { timestamps: true }
);

export const OfferLetter: Model<IOfferLetter> = mongoose.model<IOfferLetter>("OfferLetter", OfferLetterSchema);
