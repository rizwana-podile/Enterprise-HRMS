import { writeModel } from "./model_writer.mjs";

writeModel("Asset.ts", `
import mongoose, { Schema, Document, Model } from "mongoose";

export type AssetCategory = "LAPTOP" | "DESKTOP" | "MONITOR" | "PHONE" | "ID_CARD" | "VEHICLE" | "ACCESSORIES" | "OTHER";
export type AssetStatus = "AVAILABLE" | "ASSIGNED" | "MAINTENANCE" | "RETIRED";

export interface IAsset extends Document {
  organizationId: mongoose.Types.ObjectId;
  assetCode: string;
  name: string;
  category: AssetCategory;
  brand: string;
  model: string;
  serialNumber: string;
  purchaseDate: Date;
  purchaseCost: number;
  warrantyExpiryDate?: Date;
  status: AssetStatus;
  currentEmployeeId?: mongoose.Types.ObjectId;
  specifications: Record<string, string>;
  createdAt: Date;
  updatedAt: Date;
}

const AssetSchema = new Schema<IAsset>(
  {
    organizationId: { type: Schema.Types.ObjectId, ref: "Organization", required: true, index: true },
    assetCode: { type: String, required: true, uppercase: true, trim: true },
    name: { type: String, required: true, trim: true },
    category: {
      type: String,
      enum: ["LAPTOP", "DESKTOP", "MONITOR", "PHONE", "ID_CARD", "VEHICLE", "ACCESSORIES", "OTHER"],
      default: "LAPTOP",
    },
    brand: { type: String, required: true },
    model: { type: String, required: true },
    serialNumber: { type: String, required: true },
    purchaseDate: { type: Date, required: true },
    purchaseCost: { type: Number, default: 0 },
    warrantyExpiryDate: { type: Date },
    status: { type: String, enum: ["AVAILABLE", "ASSIGNED", "MAINTENANCE", "RETIRED"], default: "AVAILABLE", index: true },
    currentEmployeeId: { type: Schema.Types.ObjectId, ref: "Employee", index: true },
    specifications: { type: Map, of: String },
  },
  { timestamps: true }
);

AssetSchema.index({ organizationId: 1, assetCode: 1 }, { unique: true });
AssetSchema.index({ organizationId: 1, serialNumber: 1 }, { unique: true });

export const Asset: Model<IAsset> = mongoose.model<IAsset>("Asset", AssetSchema);
`);

writeModel("AssetAssignment.ts", `
import mongoose, { Schema, Document, Model } from "mongoose";

export interface IAssetAssignment extends Document {
  organizationId: mongoose.Types.ObjectId;
  assetId: mongoose.Types.ObjectId;
  employeeId: mongoose.Types.ObjectId;
  assignedDate: Date;
  returnDate?: Date;
  assignedCondition: string;
  returnCondition?: string;
  notes?: string;
  status: "ACTIVE" | "RETURNED";
  createdAt: Date;
  updatedAt: Date;
}

const AssetAssignmentSchema = new Schema<IAssetAssignment>(
  {
    organizationId: { type: Schema.Types.ObjectId, ref: "Organization", required: true, index: true },
    assetId: { type: Schema.Types.ObjectId, ref: "Asset", required: true, index: true },
    employeeId: { type: Schema.Types.ObjectId, ref: "Employee", required: true, index: true },
    assignedDate: { type: Date, required: true, default: Date.now },
    returnDate: { type: Date },
    assignedCondition: { type: String, default: "NEW" },
    returnCondition: { type: String },
    notes: { type: String },
    status: { type: String, enum: ["ACTIVE", "RETURNED"], default: "ACTIVE" },
  },
  { timestamps: true }
);

export const AssetAssignment: Model<IAssetAssignment> = mongoose.model<IAssetAssignment>("AssetAssignment", AssetAssignmentSchema);
`);

writeModel("ExpenseClaim.ts", `
import mongoose, { Schema, Document, Model } from "mongoose";

export type ExpenseCategory = "TRAVEL" | "MEALS" | "LODGING" | "OFFICE_SUPPLIES" | "SOFTWARE" | "TRAINING" | "OTHER";
export type ExpenseStatus = "DRAFT" | "SUBMITTED" | "MANAGER_APPROVED" | "FINANCE_APPROVED" | "REIMBURSED" | "REJECTED";

export interface IExpenseClaim extends Document {
  organizationId: mongoose.Types.ObjectId;
  employeeId: mongoose.Types.ObjectId;
  claimCode: string;
  category: ExpenseCategory;
  amount: number;
  currency: string;
  expenseDate: Date;
  merchantName: string;
  description: string;
  receiptUrl?: string;
  status: ExpenseStatus;
  managerId?: mongoose.Types.ObjectId;
  managerApprovedAt?: Date;
  managerComments?: string;
  financeId?: mongoose.Types.ObjectId;
  financeApprovedAt?: Date;
  financeComments?: string;
  reimbursedAt?: Date;
  rejectionReason?: string;
  createdAt: Date;
  updatedAt: Date;
}

const ExpenseClaimSchema = new Schema<IExpenseClaim>(
  {
    organizationId: { type: Schema.Types.ObjectId, ref: "Organization", required: true, index: true },
    employeeId: { type: Schema.Types.ObjectId, ref: "Employee", required: true, index: true },
    claimCode: { type: String, required: true, uppercase: true, trim: true },
    category: {
      type: String,
      enum: ["TRAVEL", "MEALS", "LODGING", "OFFICE_SUPPLIES", "SOFTWARE", "TRAINING", "OTHER"],
      default: "TRAVEL",
    },
    amount: { type: Number, required: true, min: 0.01 },
    currency: { type: String, default: "USD" },
    expenseDate: { type: Date, required: true },
    merchantName: { type: String, required: true },
    description: { type: String, required: true },
    receiptUrl: { type: String },
    status: {
      type: String,
      enum: ["DRAFT", "SUBMITTED", "MANAGER_APPROVED", "FINANCE_APPROVED", "REIMBURSED", "REJECTED"],
      default: "SUBMITTED",
      index: true,
    },
    managerId: { type: Schema.Types.ObjectId, ref: "Employee" },
    managerApprovedAt: { type: Date },
    managerComments: { type: String },
    financeId: { type: Schema.Types.ObjectId, ref: "Employee" },
    financeApprovedAt: { type: Date },
    financeComments: { type: String },
    reimbursedAt: { type: Date },
    rejectionReason: { type: String },
  },
  { timestamps: true }
);

ExpenseClaimSchema.index({ organizationId: 1, claimCode: 1 }, { unique: true });

export const ExpenseClaim: Model<IExpenseClaim> = mongoose.model<IExpenseClaim>("ExpenseClaim", ExpenseClaimSchema);
`);

writeModel("TravelRequest.ts", `
import mongoose, { Schema, Document, Model } from "mongoose";

export interface ITravelRequest extends Document {
  organizationId: mongoose.Types.ObjectId;
  employeeId: mongoose.Types.ObjectId;
  requestCode: string;
  destination: string;
  purpose: string;
  departureDate: Date;
  returnDate: Date;
  estimatedCost: number;
  advanceRequested: number;
  transportMode: "FLIGHT" | "TRAIN" | "CAB" | "RENTAL_CAR" | "PERSONAL_VEHICLE";
  accommodationNeeded: boolean;
  status: "SUBMITTED" | "MANAGER_APPROVED" | "FINANCE_APPROVED" | "COMPLETED" | "REJECTED";
  managerId?: mongoose.Types.ObjectId;
  managerComments?: string;
  financeId?: mongoose.Types.ObjectId;
  financeComments?: string;
  createdAt: Date;
  updatedAt: Date;
}

const TravelRequestSchema = new Schema<ITravelRequest>(
  {
    organizationId: { type: Schema.Types.ObjectId, ref: "Organization", required: true, index: true },
    employeeId: { type: Schema.Types.ObjectId, ref: "Employee", required: true, index: true },
    requestCode: { type: String, required: true, uppercase: true, trim: true },
    destination: { type: String, required: true },
    purpose: { type: String, required: true },
    departureDate: { type: Date, required: true },
    returnDate: { type: Date, required: true },
    estimatedCost: { type: Number, default: 0 },
    advanceRequested: { type: Number, default: 0 },
    transportMode: { type: String, enum: ["FLIGHT", "TRAIN", "CAB", "RENTAL_CAR", "PERSONAL_VEHICLE"], default: "FLIGHT" },
    accommodationNeeded: { type: Boolean, default: true },
    status: {
      type: String,
      enum: ["SUBMITTED", "MANAGER_APPROVED", "FINANCE_APPROVED", "COMPLETED", "REJECTED"],
      default: "SUBMITTED",
      index: true,
    },
    managerId: { type: Schema.Types.ObjectId, ref: "Employee" },
    managerComments: { type: String },
    financeId: { type: Schema.Types.ObjectId, ref: "Employee" },
    financeComments: { type: String },
  },
  { timestamps: true }
);

TravelRequestSchema.index({ organizationId: 1, requestCode: 1 }, { unique: true });

export const TravelRequest: Model<ITravelRequest> = mongoose.model<ITravelRequest>("TravelRequest", TravelRequestSchema);
`);

writeModel("Document.ts", `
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
`);

writeModel("HelpdeskTicket.ts", `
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
`);

writeModel("Announcement.ts", `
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
`);

writeModel("CompanyPolicy.ts", `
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
`);

writeModel("Notification.ts", `
import mongoose, { Schema, Document, Model } from "mongoose";

export interface INotification extends Document {
  organizationId?: mongoose.Types.ObjectId;
  recipientUserId: mongoose.Types.ObjectId;
  title: string;
  message: string;
  link?: string;
  type: "INFO" | "SUCCESS" | "WARNING" | "DANGER";
  isRead: boolean;
  readAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const NotificationSchema = new Schema<INotification>(
  {
    organizationId: { type: Schema.Types.ObjectId, ref: "Organization" },
    recipientUserId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    title: { type: String, required: true },
    message: { type: String, required: true },
    link: { type: String },
    type: { type: String, enum: ["INFO", "SUCCESS", "WARNING", "DANGER"], default: "INFO" },
    isRead: { type: Boolean, default: false, index: true },
    readAt: { type: Date },
  },
  { timestamps: true }
);

export const Notification: Model<INotification> = mongoose.model<INotification>("Notification", NotificationSchema);
`);

writeModel("AuditLog.ts", `
import mongoose, { Schema, Document, Model } from "mongoose";

export interface IAuditLog extends Document {
  organizationId?: mongoose.Types.ObjectId;
  userId?: mongoose.Types.ObjectId;
  userEmail: string;
  userRole: string;
  module: string;
  action: string;
  entity: string;
  entityId: string;
  timestamp: Date;
  ipAddress?: string;
  userAgent?: string;
  oldValues?: any;
  newValues?: any;
}

const AuditLogSchema = new Schema<IAuditLog>(
  {
    organizationId: { type: Schema.Types.ObjectId, ref: "Organization", index: true },
    userId: { type: Schema.Types.ObjectId, ref: "User" },
    userEmail: { type: String, required: true },
    userRole: { type: String, required: true },
    module: { type: String, required: true, index: true },
    action: { type: String, required: true, index: true },
    entity: { type: String, required: true },
    entityId: { type: String, required: true },
    timestamp: { type: Date, default: Date.now, index: true },
    ipAddress: { type: String },
    userAgent: { type: String },
    oldValues: { type: Schema.Types.Mixed },
    newValues: { type: Schema.Types.Mixed },
  },
  { timestamps: false }
);

export const AuditLog: Model<IAuditLog> = mongoose.model<IAuditLog>("AuditLog", AuditLogSchema);
`);
