import mongoose, { Schema, Document, Model } from "mongoose";

export interface IPayslip extends Document {
  organizationId: mongoose.Types.ObjectId;
  payrollCycleId: mongoose.Types.ObjectId;
  employeeId: mongoose.Types.ObjectId;
  payslipNumber: string;
  month: number;
  year: number;
  paymentDate: Date;
  workingDays: number;
  presentDays: number;
  unpaidDays: number;
  basicSalary: number;
  hra: number;
  specialAllowance: number;
  conveyance: number;
  medicalAllowance: number;
  otherAllowancesTotal: number;
  grossSalary: number;
  providentFund: number;
  incomeTax: number;
  employeeStateInsurance: number;
  professionalTax: number;
  lossOfPayDeduction: number;
  otherDeductionsTotal: number;
  totalDeductions: number;
  bonus: number;
  overtimePay: number;
  netSalary: number;
  currency: string;
  earningsBreakdown: { name: string; amount: number }[];
  deductionsBreakdown: { name: string; amount: number }[];
  paymentStatus: "PENDING" | "PAID";
  paymentMethod: string;
  transactionReference?: string;
  createdAt: Date;
  updatedAt: Date;
}

const PayslipSchema = new Schema<IPayslip>(
  {
    organizationId: { type: Schema.Types.ObjectId, ref: "Organization", required: true, index: true },
    payrollCycleId: { type: Schema.Types.ObjectId, ref: "PayrollCycle", required: true, index: true },
    employeeId: { type: Schema.Types.ObjectId, ref: "Employee", required: true, index: true },
    payslipNumber: { type: String, required: true, unique: true },
    month: { type: Number, required: true },
    year: { type: Number, required: true },
    paymentDate: { type: Date, required: true },
    workingDays: { type: Number, default: 30 },
    presentDays: { type: Number, default: 30 },
    unpaidDays: { type: Number, default: 0 },
    basicSalary: { type: Number, required: true },
    hra: { type: Number, default: 0 },
    specialAllowance: { type: Number, default: 0 },
    conveyance: { type: Number, default: 0 },
    medicalAllowance: { type: Number, default: 0 },
    otherAllowancesTotal: { type: Number, default: 0 },
    grossSalary: { type: Number, required: true },
    providentFund: { type: Number, default: 0 },
    incomeTax: { type: Number, default: 0 },
    employeeStateInsurance: { type: Number, default: 0 },
    professionalTax: { type: Number, default: 0 },
    lossOfPayDeduction: { type: Number, default: 0 },
    otherDeductionsTotal: { type: Number, default: 0 },
    totalDeductions: { type: Number, required: true },
    bonus: { type: Number, default: 0 },
    overtimePay: { type: Number, default: 0 },
    netSalary: { type: Number, required: true },
    currency: { type: String, default: "USD" },
    earningsBreakdown: [{ name: { type: String }, amount: { type: Number } }],
    deductionsBreakdown: [{ name: { type: String }, amount: { type: Number } }],
    paymentStatus: { type: String, enum: ["PENDING", "PAID"], default: "PENDING" },
    paymentMethod: { type: String, default: "DIRECT_DEPOSIT" },
    transactionReference: { type: String },
  },
  { timestamps: true }
);

PayslipSchema.index({ organizationId: 1, employeeId: 1, year: 1, month: 1 }, { unique: true });

export const Payslip: Model<IPayslip> = mongoose.model<IPayslip>("Payslip", PayslipSchema);
