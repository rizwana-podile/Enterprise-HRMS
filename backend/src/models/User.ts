import mongoose, { Schema, Document, Model } from "mongoose";
import { UserRole } from "../config/index.js";

export interface IUser extends Document {
  email: string;
  passwordHash: string;
  role: UserRole;
  status: "ACTIVE" | "INACTIVE" | "SUSPENDED" | "PENDING_ACTIVATION";
  organizationId?: mongoose.Types.ObjectId;
  employeeId?: mongoose.Types.ObjectId;
  lastLoginAt?: Date;
  failedLoginAttempts: number;
  lockUntil?: Date;
  passwordResetToken?: string;
  passwordResetExpires?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    passwordHash: { type: String, required: true, select: false },
    role: { type: String, enum: Object.values(UserRole), default: UserRole.EMPLOYEE, required: true, index: true },
    status: { type: String, enum: ["ACTIVE", "INACTIVE", "SUSPENDED", "PENDING_ACTIVATION"], default: "ACTIVE", index: true },
    organizationId: { type: Schema.Types.ObjectId, ref: "Organization", index: true },
    employeeId: { type: Schema.Types.ObjectId, ref: "Employee", index: true },
    lastLoginAt: { type: Date },
    failedLoginAttempts: { type: Number, default: 0 },
    lockUntil: { type: Date },
    passwordResetToken: { type: String },
    passwordResetExpires: { type: Date },
  },
  { timestamps: true }
);

UserSchema.virtual("isLocked").get(function (this: IUser) {
  return !!(this.lockUntil && this.lockUntil > new Date());
});

export const User: Model<IUser> = mongoose.model<IUser>("User", UserSchema);
