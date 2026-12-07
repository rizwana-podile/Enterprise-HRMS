import mongoose, { Schema, Document, Model } from "mongoose";

export type AssetCategory = "LAPTOP" | "DESKTOP" | "MONITOR" | "PHONE" | "ID_CARD" | "VEHICLE" | "ACCESSORIES" | "OTHER";
export type AssetStatus = "AVAILABLE" | "ASSIGNED" | "MAINTENANCE" | "RETIRED";

export interface IAsset extends Document {
  organizationId: mongoose.Types.ObjectId;
  assetCode: string;
  name: string;
  category: AssetCategory;
  brand: string;
  modelName: string;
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
    modelName: { type: String, required: true },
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
