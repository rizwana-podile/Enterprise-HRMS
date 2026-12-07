import mongoose, { Schema, Document, Model } from "mongoose";

export interface ITeam extends Document {
  organizationId: mongoose.Types.ObjectId;
  departmentId: mongoose.Types.ObjectId;
  name: string;
  code: string;
  description?: string;
  teamLeadId?: mongoose.Types.ObjectId;
  memberIds: mongoose.Types.ObjectId[];
  status: "ACTIVE" | "INACTIVE";
  createdAt: Date;
  updatedAt: Date;
}

const TeamSchema = new Schema<ITeam>(
  {
    organizationId: { type: Schema.Types.ObjectId, ref: "Organization", required: true, index: true },
    departmentId: { type: Schema.Types.ObjectId, ref: "Department", required: true, index: true },
    name: { type: String, required: true, trim: true },
    code: { type: String, required: true, uppercase: true, trim: true },
    description: { type: String },
    teamLeadId: { type: Schema.Types.ObjectId, ref: "Employee" },
    memberIds: [{ type: Schema.Types.ObjectId, ref: "Employee" }],
    status: { type: String, enum: ["ACTIVE", "INACTIVE"], default: "ACTIVE" },
  },
  { timestamps: true }
);

TeamSchema.index({ organizationId: 1, code: 1 }, { unique: true });

export const Team: Model<ITeam> = mongoose.model<ITeam>("Team", TeamSchema);
