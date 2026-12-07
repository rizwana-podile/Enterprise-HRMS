import mongoose, { Schema, Document, Model } from "mongoose";

export interface ITicketMessage {
  senderId: mongoose.Types.ObjectId;
  senderName: string;
  senderRole: string;
  message: string;
  timestamp: Date;
  attachmentUrl?: string;
}

export interface IHelpdeskTicket extends Document {
  organizationId: mongoose.Types.ObjectId;
  ticketCode: string;
  creatorEmployeeId: mongoose.Types.ObjectId;
  assignedEmployeeId?: mongoose.Types.ObjectId;
  category: "HR_QUERY" | "PAYROLL_QUERY" | "ATTENDANCE_CORRECTION" | "DOCUMENT_REQUEST" | "IT_REQUEST" | "GENERAL";
  priority: "LOW" | "MEDIUM" | "HIGH" | "URGENT";
  status: "OPEN" | "IN_PROGRESS" | "RESOLVED" | "CLOSED";
  subject: string;
  description: string;
  messages: ITicketMessage[];
  resolvedAt?: Date;
  resolutionNotes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const HelpdeskTicketSchema = new Schema<IHelpdeskTicket>(
  {
    organizationId: { type: Schema.Types.ObjectId, ref: "Organization", required: true, index: true },
    ticketCode: { type: String, required: true, uppercase: true, trim: true },
    creatorEmployeeId: { type: Schema.Types.ObjectId, ref: "Employee", required: true, index: true },
    assignedEmployeeId: { type: Schema.Types.ObjectId, ref: "Employee" },
    category: {
      type: String,
      enum: ["HR_QUERY", "PAYROLL_QUERY", "ATTENDANCE_CORRECTION", "DOCUMENT_REQUEST", "IT_REQUEST", "GENERAL"],
      default: "HR_QUERY",
    },
    priority: { type: String, enum: ["LOW", "MEDIUM", "HIGH", "URGENT"], default: "MEDIUM" },
    status: { type: String, enum: ["OPEN", "IN_PROGRESS", "RESOLVED", "CLOSED"], default: "OPEN", index: true },
    subject: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    messages: [
      {
        senderId: { type: Schema.Types.ObjectId, ref: "User", required: true },
        senderName: { type: String, required: true },
        senderRole: { type: String, required: true },
        message: { type: String, required: true },
        timestamp: { type: Date, default: Date.now },
        attachmentUrl: { type: String },
      },
    ],
    resolvedAt: { type: Date },
    resolutionNotes: { type: String },
  },
  { timestamps: true }
);

HelpdeskTicketSchema.index({ organizationId: 1, ticketCode: 1 }, { unique: true });

export const HelpdeskTicket: Model<IHelpdeskTicket> = mongoose.model<IHelpdeskTicket>("HelpdeskTicket", HelpdeskTicketSchema);
