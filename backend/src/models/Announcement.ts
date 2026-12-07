import mongoose, { Schema, Document, Model } from "mongoose";

export interface IAnnouncement extends Document {
  organizationId: mongoose.Types.ObjectId;
  title: string;
  content: string;
  priority: "NORMAL" | "IMPORTANT" | "CRITICAL";
  targetAudience: "ALL" | "SPECIFIC_DEPARTMENTS";
  targetDepartmentIds: mongoose.Types.ObjectId[];
  publishDate: Date;
  expiryDate?: Date;
  attachmentUrl?: string;
  authorId?: mongoose.Types.ObjectId;
  readReceipts: { employeeId: mongoose.Types.ObjectId; readAt: Date }[];
  createdAt: Date;
  updatedAt: Date;
}

const AnnouncementSchema = new Schema<IAnnouncement>(
  {
    organizationId: { type: Schema.Types.ObjectId, ref: "Organization", required: true, index: true },
    title: { type: String, required: true, trim: true },
    content: { type: String, required: true },
    priority: { type: String, enum: ["NORMAL", "IMPORTANT", "CRITICAL"], default: "NORMAL" },
    targetAudience: { type: String, enum: ["ALL", "SPECIFIC_DEPARTMENTS"], default: "ALL" },
    targetDepartmentIds: [{ type: Schema.Types.ObjectId, ref: "Department" }],
    publishDate: { type: Date, default: Date.now },
    expiryDate: { type: Date },
    attachmentUrl: { type: String },
    authorId: { type: Schema.Types.ObjectId, ref: "Employee" },
    readReceipts: [
      {
        employeeId: { type: Schema.Types.ObjectId, ref: "Employee" },
        readAt: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true }
);

export const Announcement: Model<IAnnouncement> = mongoose.model<IAnnouncement>("Announcement", AnnouncementSchema);
