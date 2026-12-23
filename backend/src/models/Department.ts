import mongoose, { Schema, Document, Model } from "mongoose";

export interface IDepartment extends Document {
  organizationId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  name: string;
  code: string;
  description?: string;
  parentDepartmentId?: mongoose.Types.ObjectId;
  managerId?: mongoose.Types.ObjectId;
  budget?: number;
  status: "ACTIVE" | "INACTIVE";
  createdAt: Date;
  updatedAt: Date;
}

const DepartmentSchema = new Schema<IDepartment>(
  {
    organizationId: { type: Schema.Types.ObjectId, ref: "Organization", required: true, index: true },
    branchId: { type: Schema.Types.ObjectId, ref: "Branch" },
    name: { type: String, required: true, trim: true, maxlength: 120 },
    code: { type: String, required: true, uppercase: true, trim: true },
    description: { type: String },
    parentDepartmentId: { type: Schema.Types.ObjectId, ref: "Department" },
    managerId: { type: Schema.Types.ObjectId, ref: "Employee" },
    budget: { type: Number, default: 0 },
    status: { type: String, enum: ["ACTIVE", "INACTIVE"], default: "ACTIVE" },
  },
  { timestamps: true }
);

DepartmentSchema.index({ organizationId: 1, code: 1 }, { unique: true });

export const Department: Model<IDepartment> = mongoose.model<IDepartment>("Department", DepartmentSchema);
