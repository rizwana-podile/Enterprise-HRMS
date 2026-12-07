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
