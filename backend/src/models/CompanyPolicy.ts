import mongoose, { Schema, Document, Model } from "mongoose";

export interface ICompanyPolicy extends Document {
  organizationId: mongoose.Types.ObjectId;
  title: string;
  code: string;
  category: "CONDUCT" | "LEAVE" | "IT_SECURITY" | "BENEFITS" | "REMOTE_WORK" | "GENERAL";
  content: string;
  documentUrl?: string;
  version: string;
  effectiveDate: Date;
  isMandatoryAcknowledgment: boolean;
  acknowledgments: { employeeId: mongoose.Types.ObjectId; acknowledgedAt: Date }[];
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
  createdAt: Date;
  updatedAt: Date;
}

const CompanyPolicySchema = new Schema<ICompanyPolicy>(
  {
    organizationId: { type: Schema.Types.ObjectId, ref: "Organization", required: true, index: true },
    title: { type: String, required: true, trim: true },
    code: { type: String, required: true, uppercase: true, trim: true },
    category: {
      type: String,
      enum: ["CONDUCT", "LEAVE", "IT_SECURITY", "BENEFITS", "REMOTE_WORK", "GENERAL"],
      default: "GENERAL",
    },
    content: { type: String, required: true },
    documentUrl: { type: String },
    version: { type: String, default: "1.0" },
    effectiveDate: { type: Date, required: true },
    isMandatoryAcknowledgment: { type: Boolean, default: true },
    acknowledgments: [
      {
        employeeId: { type: Schema.Types.ObjectId, ref: "Employee" },
        acknowledgedAt: { type: Date, default: Date.now },
      },
    ],
    status: { type: String, enum: ["DRAFT", "PUBLISHED", "ARCHIVED"], default: "PUBLISHED" },
  },
  { timestamps: true }
);

CompanyPolicySchema.index({ organizationId: 1, code: 1 }, { unique: true });

export const CompanyPolicy: Model<ICompanyPolicy> = mongoose.model<ICompanyPolicy>("CompanyPolicy", CompanyPolicySchema);
