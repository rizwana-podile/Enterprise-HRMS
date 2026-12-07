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
