import { writeModel } from "./model_writer.mjs";

writeModel("SalaryStructure.ts", `
import mongoose, { Schema, Document, Model } from "mongoose";

export interface ISalaryStructure extends Document {
  organizationId: mongoose.Types.ObjectId;
  name: string;
  code: string;
  description?: string;
  basicPercentage: number;
  hraPercentage: number;
  specialAllowancePercentage: number;
  conveyanceAmount: number;
  medicalAmount: number;
  pfPercentage: number;
  esiPercentage: number;
  ptAmount: number;
  status: "ACTIVE" | "INACTIVE";
  createdAt: Date;
  updatedAt: Date;
}

const SalaryStructureSchema = new Schema<ISalaryStructure>(
  {
    organizationId: { type: Schema.Types.ObjectId, ref: "Organization", required: true, index: true },
    name: { type: String, required: true, trim: true },
    code: { type: String, required: true, uppercase: true, trim: true },
    description: { type: String },
    basicPercentage: { type: Number, default: 50 },
    hraPercentage: { type: Number, default: 40 },
    specialAllowancePercentage: { type: Number, default: 15 },
    conveyanceAmount: { type: Number, default: 1600 },
    medicalAmount: { type: Number, default: 1250 },
    pfPercentage: { type: Number, default: 12 },
    esiPercentage: { type: Number, default: 0.75 },
    ptAmount: { type: Number, default: 200 },
    status: { type: String, enum: ["ACTIVE", "INACTIVE"], default: "ACTIVE" },
  },
  { timestamps: true }
);

SalaryStructureSchema.index({ organizationId: 1, code: 1 }, { unique: true });

export const SalaryStructure: Model<ISalaryStructure> = mongoose.model<ISalaryStructure>("SalaryStructure", SalaryStructureSchema);
`);

writeModel("EmployeeSalary.ts", `
import mongoose, { Schema, Document, Model } from "mongoose";

export interface IEmployeeSalary extends Document {
  organizationId: mongoose.Types.ObjectId;
  employeeId: mongoose.Types.ObjectId;
  salaryStructureId?: mongoose.Types.ObjectId;
  annualCtc: number;
  monthlyGross: number;
  currency: string;
  effectiveFrom: Date;
  customAllowances: { name: string; amount: number }[];
  customDeductions: { name: string; amount: number }[];
  status: "ACTIVE" | "INACTIVE";
  createdAt: Date;
  updatedAt: Date;
}

const EmployeeSalarySchema = new Schema<IEmployeeSalary>(
  {
    organizationId: { type: Schema.Types.ObjectId, ref: "Organization", required: true, index: true },
    employeeId: { type: Schema.Types.ObjectId, ref: "Employee", required: true, index: true },
    salaryStructureId: { type: Schema.Types.ObjectId, ref: "SalaryStructure" },
    annualCtc: { type: Number, required: true },
    monthlyGross: { type: Number, required: true },
    currency: { type: String, default: "USD" },
    effectiveFrom: { type: Date, required: true },
    customAllowances: [{ name: { type: String }, amount: { type: Number } }],
    customDeductions: [{ name: { type: String }, amount: { type: Number } }],
    status: { type: String, enum: ["ACTIVE", "INACTIVE"], default: "ACTIVE" },
  },
  { timestamps: true }
);

export const EmployeeSalary: Model<IEmployeeSalary> = mongoose.model<IEmployeeSalary>("EmployeeSalary", EmployeeSalarySchema);
`);

writeModel("PayrollCycle.ts", `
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
`);

writeModel("Payslip.ts", `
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
`);
