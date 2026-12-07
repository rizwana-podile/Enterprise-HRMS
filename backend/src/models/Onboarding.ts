import mongoose, { Schema, Document, Model } from "mongoose";

export interface IOnboardingItem {
  id: string;
  title: string;
  category: "DOCUMENT" | "IT_SETUP" | "TRAINING" | "HR_ORIENTATION" | "POLICY";
  isCompleted: boolean;
  completedAt?: Date;
  completedBy?: mongoose.Types.ObjectId;
  notes?: string;
}

export interface IOnboarding extends Document {
  organizationId: mongoose.Types.ObjectId;
  employeeId: mongoose.Types.ObjectId;
  buddyId?: mongoose.Types.ObjectId;
  startDate: Date;
  targetCompletionDate: Date;
  status: "PENDING" | "IN_PROGRESS" | "COMPLETED";
  completionPercentage: number;
  checklist: IOnboardingItem[];
  orientationDate?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const OnboardingSchema = new Schema<IOnboarding>(
  {
    organizationId: { type: Schema.Types.ObjectId, ref: "Organization", required: true, index: true },
    employeeId: { type: Schema.Types.ObjectId, ref: "Employee", required: true, unique: true, index: true },
    buddyId: { type: Schema.Types.ObjectId, ref: "Employee" },
    startDate: { type: Date, required: true },
    targetCompletionDate: { type: Date, required: true },
    status: { type: String, enum: ["PENDING", "IN_PROGRESS", "COMPLETED"], default: "IN_PROGRESS" },
    completionPercentage: { type: Number, default: 0 },
    checklist: [
      {
        id: { type: String, required: true },
        title: { type: String, required: true },
        category: { type: String, enum: ["DOCUMENT", "IT_SETUP", "TRAINING", "HR_ORIENTATION", "POLICY"], default: "DOCUMENT" },
        isCompleted: { type: Boolean, default: false },
        completedAt: { type: Date },
        completedBy: { type: Schema.Types.ObjectId, ref: "Employee" },
        notes: { type: String },
      },
    ],
    orientationDate: { type: Date },
  },
  { timestamps: true }
);

export const Onboarding: Model<IOnboarding> = mongoose.model<IOnboarding>("Onboarding", OnboardingSchema);
