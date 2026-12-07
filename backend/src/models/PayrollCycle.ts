import mongoose, { Schema, Document, Model } from "mongoose";

export type PayrollStatus = "DRAFT" | "CALCULATED" | "REVIEWED" | "APPROVED" | "PROCESSED";

export interface IPayrollCycle extends Document {
  organizationId: mongoose.Types.ObjectId;
  cycleName: string;
  month: number;
  year: number;
  startDate: Date;
  endDate: Date;
  totalEmployees: number;
  totalGrossPay: number;
  totalDeductions: number;
  totalNetPay: number;
  status: PayrollStatus;
  calculatedAt?: Date;
  reviewedAt?: Date;
  approvedAt?: Date;
  processedAt?: Date;
  approvedBy?: mongoose.Types.ObjectId;
  processedBy?: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const PayrollCycleSchema = new Schema<IPayrollCycle>(
  {
    organizationId: { type: Schema.Types.ObjectId, ref: "Organization", required: true, index: true },
    cycleName: { type: String, required: true },
    month: { type: Number, required: true },
    year: { type: Number, required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    totalEmployees: { type: Number, default: 0 },
    totalGrossPay: { type: Number, default: 0 },
    totalDeductions: { type: Number, default: 0 },
    totalNetPay: { type: Number, default: 0 },
    status: {
      type: String,
      enum: ["DRAFT", "CALCULATED", "REVIEWED", "APPROVED", "PROCESSED"],
      default: "DRAFT",
      index: true,
    },
    calculatedAt: { type: Date },
    reviewedAt: { type: Date },
    approvedAt: { type: Date },
    processedAt: { type: Date },
    approvedBy: { type: Schema.Types.ObjectId, ref: "Employee" },
    processedBy: { type: Schema.Types.ObjectId, ref: "Employee" },
  },
  { timestamps: true }
);

PayrollCycleSchema.index({ organizationId: 1, year: 1, month: 1 }, { unique: true });

export const PayrollCycle: Model<IPayrollCycle> = mongoose.model<IPayrollCycle>("PayrollCycle", PayrollCycleSchema);
