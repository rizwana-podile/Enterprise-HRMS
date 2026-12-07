import mongoose, { Schema, Document, Model } from "mongoose";

export interface ITravelRequest extends Document {
  organizationId: mongoose.Types.ObjectId;
  employeeId: mongoose.Types.ObjectId;
  requestCode: string;
  destination: string;
  purpose: string;
  departureDate: Date;
  returnDate: Date;
  estimatedCost: number;
  advanceRequested: number;
  transportMode: "FLIGHT" | "TRAIN" | "CAB" | "RENTAL_CAR" | "PERSONAL_VEHICLE";
  accommodationNeeded: boolean;
  status: "SUBMITTED" | "MANAGER_APPROVED" | "FINANCE_APPROVED" | "COMPLETED" | "REJECTED";
  managerId?: mongoose.Types.ObjectId;
  managerComments?: string;
  financeId?: mongoose.Types.ObjectId;
  financeComments?: string;
  createdAt: Date;
  updatedAt: Date;
}

const TravelRequestSchema = new Schema<ITravelRequest>(
  {
    organizationId: { type: Schema.Types.ObjectId, ref: "Organization", required: true, index: true },
    employeeId: { type: Schema.Types.ObjectId, ref: "Employee", required: true, index: true },
    requestCode: { type: String, required: true, uppercase: true, trim: true },
    destination: { type: String, required: true },
    purpose: { type: String, required: true },
    departureDate: { type: Date, required: true },
    returnDate: { type: Date, required: true },
    estimatedCost: { type: Number, default: 0 },
    advanceRequested: { type: Number, default: 0 },
    transportMode: { type: String, enum: ["FLIGHT", "TRAIN", "CAB", "RENTAL_CAR", "PERSONAL_VEHICLE"], default: "FLIGHT" },
    accommodationNeeded: { type: Boolean, default: true },
    status: {
      type: String,
      enum: ["SUBMITTED", "MANAGER_APPROVED", "FINANCE_APPROVED", "COMPLETED", "REJECTED"],
      default: "SUBMITTED",
      index: true,
    },
    managerId: { type: Schema.Types.ObjectId, ref: "Employee" },
    managerComments: { type: String },
    financeId: { type: Schema.Types.ObjectId, ref: "Employee" },
    financeComments: { type: String },
  },
  { timestamps: true }
);

TravelRequestSchema.index({ organizationId: 1, requestCode: 1 }, { unique: true });

export const TravelRequest: Model<ITravelRequest> = mongoose.model<ITravelRequest>("TravelRequest", TravelRequestSchema);
