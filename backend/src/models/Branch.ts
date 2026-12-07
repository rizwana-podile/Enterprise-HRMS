import mongoose, { Schema, Document, Model } from "mongoose";

export interface IBranch extends Document {
  organizationId: mongoose.Types.ObjectId;
  name: string;
  code: string;
  phone?: string;
  email?: string;
  address: {
    street: string;
    city: string;
    state: string;
    country: string;
    postalCode: string;
  };
  branchHeadId?: mongoose.Types.ObjectId;
  geofence?: {
    latitude: number;
    longitude: number;
    radiusMeters: number;
  };
  holidayList: { name: string; date: Date; isOptional: boolean }[];
  status: "ACTIVE" | "INACTIVE";
  createdAt: Date;
  updatedAt: Date;
}

const BranchSchema = new Schema<IBranch>(
  {
    organizationId: { type: Schema.Types.ObjectId, ref: "Organization", required: true, index: true },
    name: { type: String, required: true, trim: true },
    code: { type: String, required: true, uppercase: true, trim: true },
    phone: { type: String },
    email: { type: String },
    address: {
      street: { type: String, default: "" },
      city: { type: String, default: "" },
      state: { type: String, default: "" },
      country: { type: String, default: "" },
      postalCode: { type: String, default: "" },
    },
    branchHeadId: { type: Schema.Types.ObjectId, ref: "Employee" },
    geofence: {
      latitude: { type: Number },
      longitude: { type: Number },
      radiusMeters: { type: Number, default: 200 },
    },
    holidayList: [
      {
        name: { type: String, required: true },
        date: { type: Date, required: true },
        isOptional: { type: Boolean, default: false },
      },
    ],
    status: { type: String, enum: ["ACTIVE", "INACTIVE"], default: "ACTIVE" },
  },
  { timestamps: true }
);

BranchSchema.index({ organizationId: 1, code: 1 }, { unique: true });

export const Branch: Model<IBranch> = mongoose.model<IBranch>("Branch", BranchSchema);
