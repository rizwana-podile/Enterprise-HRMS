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
