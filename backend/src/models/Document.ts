import mongoose, { Schema, Document, Model } from "mongoose";

export type DocType = "RESUME" | "ID_PROOF" | "OFFER_LETTER" | "CONTRACT" | "CERTIFICATE" | "PAYSLIP" | "TAX_DOCUMENT" | "POLICY" | "OTHER";

export interface IDocumentRecord extends Document {
  organizationId: mongoose.Types.ObjectId;
  employeeId?: mongoose.Types.ObjectId;
  title: string;
  documentType: DocType;
  fileUrl: string;
  fileSizeBytes: number;
  mimeType: string;
  expiryDate?: Date;
  version: number;
  isVerified: boolean;
  verifiedBy?: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const DocumentRecordSchema = new Schema<IDocumentRecord>(
  {
    organizationId: { type: Schema.Types.ObjectId, ref: "Organization", required: true, index: true },
    employeeId: { type: Schema.Types.ObjectId, ref: "Employee", index: true },
    title: { type: String, required: true, trim: true },
    documentType: {
      type: String,
      enum: ["RESUME", "ID_PROOF", "OFFER_LETTER", "CONTRACT", "CERTIFICATE", "PAYSLIP", "TAX_DOCUMENT", "POLICY", "OTHER"],
      default: "OTHER",
    },
    fileUrl: { type: String, required: true },
    fileSizeBytes: { type: Number, default: 0 },
    mimeType: { type: String, default: "application/octet-stream" },
    expiryDate: { type: Date },
    version: { type: Number, default: 1 },
    isVerified: { type: Boolean, default: false },
    verifiedBy: { type: Schema.Types.ObjectId, ref: "Employee" },
  },
  { timestamps: true }
);

export const DocumentRecord: Model<IDocumentRecord> = mongoose.model<IDocumentRecord>("DocumentRecord", DocumentRecordSchema);
