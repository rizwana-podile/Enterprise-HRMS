import fs from "fs";
import path from "path";

const baseDir = "C:/Users/user/.gemini/antigravity/scratch/enterprise-hrms/backend/src/models";

function writeModel(fileName, content) {
  const fullPath = path.join(baseDir, fileName);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content.trim() + "\n", "utf8");
  console.log(`[Model Generated] ${fileName}`);
}

// 8. JobRequisition.ts
writeModel("JobRequisition.ts", `
import mongoose, { Schema, Document, Model } from "mongoose";

export interface IJobRequisition extends Document {
  organizationId: mongoose.Types.ObjectId;
  departmentId: mongoose.Types.ObjectId;
  designationId?: mongoose.Types.ObjectId;
  requisitionCode: string;
  title: string;
  description: string;
  requirements: string[];
  skillsRequired: string[];
  experienceYearsMin: number;
  experienceYearsMax: number;
  minSalary: number;
  maxSalary: number;
  currency: string;
  locationType: "ON_SITE" | "REMOTE" | "HYBRID";
  locationCity?: string;
  employmentType: "FULL_TIME" | "PART_TIME" | "CONTRACT" | "INTERN";
  openingsCount: number;
  hiredCount: number;
  status: "DRAFT" | "PUBLISHED" | "CLOSED" | "CANCELLED";
  postedDate?: Date;
  closingDate?: Date;
  hiringManagerId?: mongoose.Types.ObjectId;
  recruiterId?: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const JobRequisitionSchema = new Schema<IJobRequisition>(
  {
    organizationId: { type: Schema.Types.ObjectId, ref: "Organization", required: true, index: true },
    departmentId: { type: Schema.Types.ObjectId, ref: "Department", required: true, index: true },
    designationId: { type: Schema.Types.ObjectId, ref: "Designation" },
    requisitionCode: { type: String, required: true, uppercase: true, trim: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    requirements: [{ type: String }],
    skillsRequired: [{ type: String }],
    experienceYearsMin: { type: Number, default: 0 },
    experienceYearsMax: { type: Number, default: 10 },
    minSalary: { type: Number, default: 0 },
    maxSalary: { type: Number, default: 0 },
    currency: { type: String, default: "USD" },
    locationType: { type: String, enum: ["ON_SITE", "REMOTE", "HYBRID"], default: "HYBRID" },
    locationCity: { type: String },
    employmentType: { type: String, enum: ["FULL_TIME", "PART_TIME", "CONTRACT", "INTERN"], default: "FULL_TIME" },
    openingsCount: { type: Number, default: 1 },
    hiredCount: { type: Number, default: 0 },
    status: { type: String, enum: ["DRAFT", "PUBLISHED", "CLOSED", "CANCELLED"], default: "DRAFT", index: true },
    postedDate: { type: Date },
    closingDate: { type: Date },
    hiringManagerId: { type: Schema.Types.ObjectId, ref: "Employee" },
    recruiterId: { type: Schema.Types.ObjectId, ref: "Employee" },
  },
  { timestamps: true }
);

JobRequisitionSchema.index({ organizationId: 1, requisitionCode: 1 }, { unique: true });

export const JobRequisition: Model<IJobRequisition> = mongoose.model<IJobRequisition>("JobRequisition", JobRequisitionSchema);
`);

// 9. Candidate.ts
writeModel("Candidate.ts", `
import mongoose, { Schema, Document, Model } from "mongoose";

export type CandidateStage =
  | "APPLIED"
  | "SCREENING"
  | "SHORTLISTED"
  | "INTERVIEW"
  | "TECHNICAL_ROUND"
  | "HR_ROUND"
  | "OFFER"
  | "HIRED"
  | "REJECTED";

export interface ICandidate extends Document {
  organizationId: mongoose.Types.ObjectId;
  jobRequisitionId: mongoose.Types.ObjectId;
  candidateCode: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  resumeUrl?: string;
  portfolioUrl?: string;
  linkedInUrl?: string;
  skills: string[];
  experienceYears: number;
  currentCompany?: string;
  currentDesignation?: string;
  currentCtc?: number;
  expectedCtc?: number;
  noticePeriodDays?: number;
  stage: CandidateStage;
  source: string; // "WEBSITE", "LINKEDIN", "REFERRAL", "AGENCY"
  rating?: number; // 1-5
  rejectionReason?: string;
  hiredEmployeeId?: mongoose.Types.ObjectId;
  appliedDate: Date;
  notes: { author: string; content: string; createdAt: Date }[];
  createdAt: Date;
  updatedAt: Date;
}

const CandidateSchema = new Schema<ICandidate>(
  {
    organizationId: { type: Schema.Types.ObjectId, ref: "Organization", required: true, index: true },
    jobRequisitionId: { type: Schema.Types.ObjectId, ref: "JobRequisition", required: true, index: true },
    candidateCode: { type: String, required: true, uppercase: true, trim: true },
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, required: true },
    resumeUrl: { type: String },
    portfolioUrl: { type: String },
    linkedInUrl: { type: String },
    skills: [{ type: String }],
    experienceYears: { type: Number, default: 0 },
    currentCompany: { type: String },
    currentDesignation: { type: String },
    currentCtc: { type: Number },
    expectedCtc: { type: Number },
    noticePeriodDays: { type: Number, default: 30 },
    stage: {
      type: String,
      enum: ["APPLIED", "SCREENING", "SHORTLISTED", "INTERVIEW", "TECHNICAL_ROUND", "HR_ROUND", "OFFER", "HIRED", "REJECTED"],
      default: "APPLIED",
      index: true,
    },
    source: { type: String, default: "WEBSITE" },
    rating: { type: Number, min: 1, max: 5 },
    rejectionReason: { type: String },
    hiredEmployeeId: { type: Schema.Types.ObjectId, ref: "Employee" },
    appliedDate: { type: Date, default: Date.now },
    notes: [
      {
        author: { type: String, required: true },
        content: { type: String, required: true },
        createdAt: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true }
);

CandidateSchema.index({ organizationId: 1, candidateCode: 1 }, { unique: true });

CandidateSchema.virtual("fullName").get(function (this: ICandidate) {
  return \`\${this.firstName} \${this.lastName}\`;
});

export const Candidate: Model<ICandidate> = mongoose.model<ICandidate>("Candidate", CandidateSchema);
`);

// 10. Interview.ts
writeModel("Interview.ts", `
import mongoose, { Schema, Document, Model } from "mongoose";

export interface IInterview extends Document {
  organizationId: mongoose.Types.ObjectId;
  candidateId: mongoose.Types.ObjectId;
  jobRequisitionId: mongoose.Types.ObjectId;
  roundName: string; // "Initial Screen", "Technical Round 1", "System Design", "HR Cultural Fit"
  interviewerIds: mongoose.Types.ObjectId[];
  scheduledAt: Date;
  durationMinutes: number;
  meetingLink?: string;
  location?: string;
  status: "SCHEDULED" | "COMPLETED" | "CANCELLED" | "NO_SHOW";
  feedback?: {
    technicalScore: number; // 1-5
    communicationScore: number;
    problemSolvingScore: number;
    culturalFitScore: number;
    summaryNotes: string;
    recommendation: "STRONG_HIRE" | "HIRE" | "HOLD" | "NO_HIRE";
    submittedAt: Date;
  };
  createdAt: Date;
  updatedAt: Date;
}

const InterviewSchema = new Schema<IInterview>(
  {
    organizationId: { type: Schema.Types.ObjectId, ref: "Organization", required: true, index: true },
    candidateId: { type: Schema.Types.ObjectId, ref: "Candidate", required: true, index: true },
    jobRequisitionId: { type: Schema.Types.ObjectId, ref: "JobRequisition", required: true, index: true },
    roundName: { type: String, required: true },
    interviewerIds: [{ type: Schema.Types.ObjectId, ref: "Employee" }],
    scheduledAt: { type: Date, required: true, index: true },
    durationMinutes: { type: Number, default: 45 },
    meetingLink: { type: String },
    location: { type: String },
    status: { type: String, enum: ["SCHEDULED", "COMPLETED", "CANCELLED", "NO_SHOW"], default: "SCHEDULED" },
    feedback: {
      technicalScore: { type: Number, min: 1, max: 5 },
      communicationScore: { type: Number, min: 1, max: 5 },
      problemSolvingScore: { type: Number, min: 1, max: 5 },
      culturalFitScore: { type: Number, min: 1, max: 5 },
      summaryNotes: { type: String },
      recommendation: { type: String, enum: ["STRONG_HIRE", "HIRE", "HOLD", "NO_HIRE"] },
      submittedAt: { type: Date },
    },
  },
  { timestamps: true }
);

export const Interview: Model<IInterview> = mongoose.model<IInterview>("Interview", InterviewSchema);
`);

// 11. OfferLetter.ts
writeModel("OfferLetter.ts", `
import mongoose, { Schema, Document, Model } from "mongoose";

export interface IOfferLetter extends Document {
  organizationId: mongoose.Types.ObjectId;
  candidateId: mongoose.Types.ObjectId;
  jobRequisitionId: mongoose.Types.ObjectId;
  designationId: mongoose.Types.ObjectId;
  departmentId: mongoose.Types.ObjectId;
  annualCtc: number;
  currency: string;
  proposedJoiningDate: Date;
  expiryDate: Date;
  benefitsDescription: string;
  termsAndConditions: string;
  status: "DRAFT" | "SENT" | "ACCEPTED" | "REJECTED" | "EXPIRED";
  sentAt?: Date;
  decisionAt?: Date;
  offerLetterUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

const OfferLetterSchema = new Schema<IOfferLetter>(
  {
    organizationId: { type: Schema.Types.ObjectId, ref: "Organization", required: true, index: true },
    candidateId: { type: Schema.Types.ObjectId, ref: "Candidate", required: true, index: true },
    jobRequisitionId: { type: Schema.Types.ObjectId, ref: "JobRequisition", required: true },
    designationId: { type: Schema.Types.ObjectId, ref: "Designation", required: true },
    departmentId: { type: Schema.Types.ObjectId, ref: "Department", required: true },
    annualCtc: { type: Number, required: true },
    currency: { type: String, default: "USD" },
    proposedJoiningDate: { type: Date, required: true },
    expiryDate: { type: Date, required: true },
    benefitsDescription: { type: String, default: "" },
    termsAndConditions: { type: String, default: "" },
    status: { type: String, enum: ["DRAFT", "SENT", "ACCEPTED", "REJECTED", "EXPIRED"], default: "DRAFT" },
    sentAt: { type: Date },
    decisionAt: { type: Date },
    offerLetterUrl: { type: String },
  },
  { timestamps: true }
);

export const OfferLetter: Model<IOfferLetter> = mongoose.model<IOfferLetter>("OfferLetter", OfferLetterSchema);
`);

// 12. Onboarding.ts
writeModel("Onboarding.ts", `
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
`);

// 13. Attendance.ts
writeModel("Attendance.ts", `
import mongoose, { Schema, Document, Model } from "mongoose";

export interface IAttendance extends Document {
  organizationId: mongoose.Types.ObjectId;
  employeeId: mongoose.Types.ObjectId;
  date: Date; // Normalized to YYYY-MM-DD 00:00:00
  checkIn: Date;
  checkOut?: Date;
  shiftId?: mongoose.Types.ObjectId;
  breaks: { startTime: Date; endTime?: Date; durationMinutes?: number; reason?: string }[];
  totalWorkMinutes: number;
  totalWorkHours: number;
  status: "PRESENT" | "HALF_DAY" | "ABSENT" | "ON_LEAVE";
  isLate: boolean;
  lateMinutes: number;
  isEarlyDeparture: boolean;
  earlyDepartureMinutes: number;
  isOvertime: boolean;
  overtimeMinutes: number;
  checkInIp?: string;
  checkOutIp?: string;
  checkInNotes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const AttendanceSchema = new Schema<IAttendance>(
  {
    organizationId: { type: Schema.Types.ObjectId, ref: "Organization", required: true, index: true },
    employeeId: { type: Schema.Types.ObjectId, ref: "Employee", required: true, index: true },
    date: { type: Date, required: true, index: true },
    checkIn: { type: Date, required: true },
    checkOut: { type: Date },
    shiftId: { type: Schema.Types.ObjectId, ref: "Shift" },
    breaks: [
      {
        startTime: { type: Date, required: true },
        endTime: { type: Date },
        durationMinutes: { type: Number, default: 0 },
        reason: { type: String },
      },
    ],
    totalWorkMinutes: { type: Number, default: 0 },
    totalWorkHours: { type: Number, default: 0 },
    status: { type: String, enum: ["PRESENT", "HALF_DAY", "ABSENT", "ON_LEAVE"], default: "PRESENT" },
    isLate: { type: Boolean, default: false },
    lateMinutes: { type: Number, default: 0 },
    isEarlyDeparture: { type: Boolean, default: false },
    earlyDepartureMinutes: { type: Number, default: 0 },
    isOvertime: { type: Boolean, default: false },
    overtimeMinutes: { type: Number, default: 0 },
    checkInIp: { type: String },
    checkOutIp: { type: String },
    checkInNotes: { type: String },
  },
  { timestamps: true }
);

AttendanceSchema.index({ organizationId: 1, employeeId: 1, date: 1 }, { unique: true });

export const Attendance: Model<IAttendance> = mongoose.model<IAttendance>("Attendance", AttendanceSchema);
`);

// 14. AttendanceCorrection.ts
writeModel("AttendanceCorrection.ts", `
import mongoose, { Schema, Document, Model } from "mongoose";

export interface IAttendanceCorrection extends Document {
  organizationId: mongoose.Types.ObjectId;
  employeeId: mongoose.Types.ObjectId;
  attendanceId?: mongoose.Types.ObjectId;
  date: Date;
  requestedCheckIn: Date;
  requestedCheckOut: Date;
  reason: string;
  status: "PENDING" | "APPROVED" | "REJECTED";
  reviewedBy?: mongoose.Types.ObjectId;
  reviewedAt?: Date;
  reviewerComment?: string;
  createdAt: Date;
  updatedAt: Date;
}

const AttendanceCorrectionSchema = new Schema<IAttendanceCorrection>(
  {
    organizationId: { type: Schema.Types.ObjectId, ref: "Organization", required: true, index: true },
    employeeId: { type: Schema.Types.ObjectId, ref: "Employee", required: true, index: true },
    attendanceId: { type: Schema.Types.ObjectId, ref: "Attendance" },
    date: { type: Date, required: true },
    requestedCheckIn: { type: Date, required: true },
    requestedCheckOut: { type: Date, required: true },
    reason: { type: String, required: true },
    status: { type: String, enum: ["PENDING", "APPROVED", "REJECTED"], default: "PENDING", index: true },
    reviewedBy: { type: Schema.Types.ObjectId, ref: "Employee" },
    reviewedAt: { type: Date },
    reviewerComment: { type: String },
  },
  { timestamps: true }
);

export const AttendanceCorrection: Model<IAttendanceCorrection> = mongoose.model<IAttendanceCorrection>(
  "AttendanceCorrection",
  AttendanceCorrectionSchema
);
`);

// 15. LeaveType.ts
writeModel("LeaveType.ts", `
import mongoose, { Schema, Document, Model } from "mongoose";

export interface ILeaveType extends Document {
  organizationId: mongoose.Types.ObjectId;
  name: string;
  code: string;
  defaultDaysPerYear: number;
  isCarryForward: boolean;
  maxCarryForwardDays: number;
  isPaid: boolean;
  requiresProof: boolean;
  applicableGender: "ALL" | "MALE" | "FEMALE";
  description?: string;
  status: "ACTIVE" | "INACTIVE";
  createdAt: Date;
  updatedAt: Date;
}

const LeaveTypeSchema = new Schema<ILeaveType>(
  {
    organizationId: { type: Schema.Types.ObjectId, ref: "Organization", required: true, index: true },
    name: { type: String, required: true, trim: true },
    code: { type: String, required: true, uppercase: true, trim: true },
    defaultDaysPerYear: { type: Number, required: true, default: 12 },
    isCarryForward: { type: Boolean, default: true },
    maxCarryForwardDays: { type: Number, default: 5 },
    isPaid: { type: Boolean, default: true },
    requiresProof: { type: Boolean, default: false },
    applicableGender: { type: String, enum: ["ALL", "MALE", "FEMALE"], default: "ALL" },
    description: { type: String },
    status: { type: String, enum: ["ACTIVE", "INACTIVE"], default: "ACTIVE" },
  },
  { timestamps: true }
);

LeaveTypeSchema.index({ organizationId: 1, code: 1 }, { unique: true });

export const LeaveType: Model<ILeaveType> = mongoose.model<ILeaveType>("LeaveType", LeaveTypeSchema);
`);

// 16. LeaveBalance.ts
writeModel("LeaveBalance.ts", `
import mongoose, { Schema, Document, Model } from "mongoose";

export interface ILeaveBalance extends Document {
  organizationId: mongoose.Types.ObjectId;
  employeeId: mongoose.Types.ObjectId;
  leaveTypeId: mongoose.Types.ObjectId;
  year: number;
  totalAllocated: number;
  usedDays: number;
  pendingDays: number;
  remainingDays: number;
  createdAt: Date;
  updatedAt: Date;
}

const LeaveBalanceSchema = new Schema<ILeaveBalance>(
  {
    organizationId: { type: Schema.Types.ObjectId, ref: "Organization", required: true, index: true },
    employeeId: { type: Schema.Types.ObjectId, ref: "Employee", required: true, index: true },
    leaveTypeId: { type: Schema.Types.ObjectId, ref: "LeaveType", required: true, index: true },
    year: { type: Number, required: true, default: new Date().getFullYear() },
    totalAllocated: { type: Number, required: true, default: 0 },
    usedDays: { type: Number, default: 0 },
    pendingDays: { type: Number, default: 0 },
    remainingDays: { type: Number, default: 0 },
  },
  { timestamps: true }
);

LeaveBalanceSchema.index({ organizationId: 1, employeeId: 1, leaveTypeId: 1, year: 1 }, { unique: true });

export const LeaveBalance: Model<ILeaveBalance> = mongoose.model<ILeaveBalance>("LeaveBalance", LeaveBalanceSchema);
`);

// 17. LeaveRequest.ts
writeModel("LeaveRequest.ts", `
import mongoose, { Schema, Document, Model } from "mongoose";

export interface ILeaveRequest extends Document {
  organizationId: mongoose.Types.ObjectId;
  employeeId: mongoose.Types.ObjectId;
  leaveTypeId: mongoose.Types.ObjectId;
  startDate: Date;
  endDate: Date;
  totalDays: number;
  reason: string;
  attachmentUrl?: string;
  status: "PENDING" | "MANAGER_APPROVED" | "HR_APPROVED" | "REJECTED" | "CANCELLED";
  managerId?: mongoose.Types.ObjectId;
  managerComment?: string;
  managerActionAt?: Date;
  hrId?: mongoose.Types.ObjectId;
  hrComment?: string;
  hrActionAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const LeaveRequestSchema = new Schema<ILeaveRequest>(
  {
    organizationId: { type: Schema.Types.ObjectId, ref: "Organization", required: true, index: true },
    employeeId: { type: Schema.Types.ObjectId, ref: "Employee", required: true, index: true },
    leaveTypeId: { type: Schema.Types.ObjectId, ref: "LeaveType", required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    totalDays: { type: Number, required: true, min: 0.5 },
    reason: { type: String, required: true },
    attachmentUrl: { type: String },
    status: {
      type: String,
      enum: ["PENDING", "MANAGER_APPROVED", "HR_APPROVED", "REJECTED", "CANCELLED"],
      default: "PENDING",
      index: true,
    },
    managerId: { type: Schema.Types.ObjectId, ref: "Employee" },
    managerComment: { type: String },
    managerActionAt: { type: Date },
    hrId: { type: Schema.Types.ObjectId, ref: "Employee" },
    hrComment: { type: String },
    hrActionAt: { type: Date },
  },
  { timestamps: true }
);

export const LeaveRequest: Model<ILeaveRequest> = mongoose.model<ILeaveRequest>("LeaveRequest", LeaveRequestSchema);
`);

// 18. Shift.ts
writeModel("Shift.ts", `
import mongoose, { Schema, Document, Model } from "mongoose";

export interface IShift extends Document {
  organizationId: mongoose.Types.ObjectId;
  name: string;
  code: string;
  startTime: string; // "09:00"
  endTime: string;   // "18:00"
  graceMinutes: number;
  breakDurationMinutes: number;
  isNightShift: boolean;
  differentialAllowance: number;
  description?: string;
  status: "ACTIVE" | "INACTIVE";
  createdAt: Date;
  updatedAt: Date;
}

const ShiftSchema = new Schema<IShift>(
  {
    organizationId: { type: Schema.Types.ObjectId, ref: "Organization", required: true, index: true },
    name: { type: String, required: true, trim: true },
    code: { type: String, required: true, uppercase: true, trim: true },
    startTime: { type: String, required: true },
    endTime: { type: String, required: true },
    graceMinutes: { type: Number, default: 15 },
    breakDurationMinutes: { type: Number, default: 60 },
    isNightShift: { type: Boolean, default: false },
    differentialAllowance: { type: Number, default: 0 },
    description: { type: String },
    status: { type: String, enum: ["ACTIVE", "INACTIVE"], default: "ACTIVE" },
  },
  { timestamps: true }
);

ShiftSchema.index({ organizationId: 1, code: 1 }, { unique: true });

export const Shift: Model<IShift> = mongoose.model<IShift>("Shift", ShiftSchema);
`);

// 19. ShiftAssignment.ts
writeModel("ShiftAssignment.ts", `
import mongoose, { Schema, Document, Model } from "mongoose";

export interface IShiftAssignment extends Document {
  organizationId: mongoose.Types.ObjectId;
  employeeId: mongoose.Types.ObjectId;
  shiftId: mongoose.Types.ObjectId;
  startDate: Date;
  endDate: Date;
  status: "SCHEDULED" | "ACTIVE" | "COMPLETED";
  createdAt: Date;
  updatedAt: Date;
}

const ShiftAssignmentSchema = new Schema<IShiftAssignment>(
  {
    organizationId: { type: Schema.Types.ObjectId, ref: "Organization", required: true, index: true },
    employeeId: { type: Schema.Types.ObjectId, ref: "Employee", required: true, index: true },
    shiftId: { type: Schema.Types.ObjectId, ref: "Shift", required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    status: { type: String, enum: ["SCHEDULED", "ACTIVE", "COMPLETED"], default: "ACTIVE" },
  },
  { timestamps: true }
);

export const ShiftAssignment: Model<IShiftAssignment> = mongoose.model<IShiftAssignment>("ShiftAssignment", ShiftAssignmentSchema);
`);

// 20. ShiftSwapRequest.ts
writeModel("ShiftSwapRequest.ts", `
import mongoose, { Schema, Document, Model } from "mongoose";

export interface IShiftSwapRequest extends Document {
  organizationId: mongoose.Types.ObjectId;
  requesterEmployeeId: mongoose.Types.ObjectId;
  targetEmployeeId: mongoose.Types.ObjectId;
  requesterShiftId: mongoose.Types.ObjectId;
  targetShiftId: mongoose.Types.ObjectId;
  swapDate: Date;
  reason: string;
  status: "PENDING_PEER" | "PENDING_MANAGER" | "APPROVED" | "REJECTED" | "CANCELLED";
  managerId?: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const ShiftSwapRequestSchema = new Schema<IShiftSwapRequest>(
  {
    organizationId: { type: Schema.Types.ObjectId, ref: "Organization", required: true, index: true },
    requesterEmployeeId: { type: Schema.Types.ObjectId, ref: "Employee", required: true, index: true },
    targetEmployeeId: { type: Schema.Types.ObjectId, ref: "Employee", required: true, index: true },
    requesterShiftId: { type: Schema.Types.ObjectId, ref: "Shift", required: true },
    targetShiftId: { type: Schema.Types.ObjectId, ref: "Shift", required: true },
    swapDate: { type: Date, required: true },
    reason: { type: String, required: true },
    status: {
      type: String,
      enum: ["PENDING_PEER", "PENDING_MANAGER", "APPROVED", "REJECTED", "CANCELLED"],
      default: "PENDING_PEER",
    },
    managerId: { type: Schema.Types.ObjectId, ref: "Employee" },
  },
  { timestamps: true }
);

export const ShiftSwapRequest: Model<IShiftSwapRequest> = mongoose.model<IShiftSwapRequest>("ShiftSwapRequest", ShiftSwapRequestSchema);
`);

console.log("Batch 2 of models created.");
