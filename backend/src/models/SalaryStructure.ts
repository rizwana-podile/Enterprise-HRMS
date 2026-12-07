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
