import { JobRequisition, IJobRequisition, Candidate, ICandidate, Interview, IInterview, OfferLetter, IOfferLetter, Employee, User, Department, Designation, Organization } from "../models/index.js";
import { ApiError } from "../middleware/errorHandler.js";
import { hashPassword } from "../utils/password.js";
import { UserRole } from "../config/index.js";
import { LeaveService } from "./LeaveService.js";
import { OnboardingService } from "./OnboardingService.js";

export class RecruitmentService {
  // Jobs
  public static async getJobs(orgId: string, filters: any): Promise<IJobRequisition[]> {
    const query: any = { organizationId: orgId };
    if (filters.status) query.status = filters.status;
    if (filters.departmentId) query.departmentId = filters.departmentId;
    return JobRequisition.find(query).populate("departmentId designationId hiringManagerId recruiterId").sort({ createdAt: -1 });
  }

  public static async getJobById(id: string, orgId?: string): Promise<IJobRequisition> {
    const query: any = { _id: id };
    if (orgId) query.organizationId = orgId;
    const job = await JobRequisition.findOne(query).populate("departmentId designationId hiringManagerId recruiterId");
    if (!job) throw ApiError.notFound("Job requisition not found");
    return job;
  }

  public static async createJob(data: any): Promise<IJobRequisition> {
    if (!data.organizationId) {
      const org = await Organization.findOne();
      if (org) data.organizationId = org._id;
    }
    if (!data.requisitionCode) {
      data.requisitionCode = `REQ-${Date.now().toString().slice(-6)}`;
    }
    if (!data.departmentId) {
      const dept = await Department.findOne({ organizationId: data.organizationId });
      if (dept) data.departmentId = dept._id;
    }
    if (!data.status) {
      data.status = "PUBLISHED";
    }
    return JobRequisition.create(data);
  }

  public static async updateJob(id: string, data: Partial<IJobRequisition>, orgId?: string): Promise<IJobRequisition> {
    const query: any = { _id: id };
    if (orgId) query.organizationId = orgId;
    const job = await JobRequisition.findOneAndUpdate(query, { $set: data }, { new: true });
    if (!job) throw ApiError.notFound("Job requisition not found");
    return job;
  }

  // Candidates
  public static async getCandidates(orgId: string, filters: any): Promise<ICandidate[]> {
    const query: any = { organizationId: orgId };
    if (filters.jobRequisitionId) query.jobRequisitionId = filters.jobRequisitionId;
    if (filters.stage) query.stage = filters.stage;
    return Candidate.find(query).populate("jobRequisitionId").sort({ appliedDate: -1 });
  }

  public static async getCandidateById(id: string, orgId?: string): Promise<ICandidate> {
    const query: any = { _id: id };
    if (orgId) query.organizationId = orgId;
    const cand = await Candidate.findOne(query).populate("jobRequisitionId hiredEmployeeId");
    if (!cand) throw ApiError.notFound("Candidate not found");
    return cand;
  }

  public static async createCandidate(data: any): Promise<ICandidate> {
    if (!data.candidateCode) {
      data.candidateCode = `CAND-${Date.now().toString().slice(-6)}`;
    }
    if (!data.stage) {
      data.stage = "APPLIED";
    }
    if (!data.appliedDate) {
      data.appliedDate = new Date();
    }
    return Candidate.create(data);
  }

  public static async updateCandidateStage(id: string, stage: string, notes?: string, orgId?: string): Promise<ICandidate> {
    const query: any = { _id: id };
    if (orgId) query.organizationId = orgId;
    const update: any = { $set: { stage } };
    if (notes) {
      update.$push = { notes: { author: "System/Recruiter", content: notes, createdAt: new Date() } };
    }
    const cand = await Candidate.findOneAndUpdate(query, update, { new: true });
    if (!cand) throw ApiError.notFound("Candidate not found");
    return cand;
  }

  // Convert hired candidate to employee
  public static async hireCandidate(
    candidateId: string,
    data: any,
    orgId: string
  ): Promise<{ employee: any; user: any }> {
    const candidate = await Candidate.findOne({ _id: candidateId, organizationId: orgId });
    if (!candidate) throw ApiError.notFound("Candidate not found");

    const tempPassword = "Password123!";
    const passwordHash = await hashPassword(tempPassword);

    let user = await User.findOne({ email: candidate.email.toLowerCase() });
    if (!user) {
      user = await User.create({
        email: candidate.email.toLowerCase(),
        passwordHash,
        role: UserRole.EMPLOYEE,
        organizationId: orgId,
        status: "ACTIVE",
      });
    }

    let departmentId = data?.departmentId;
    let designationId = data?.designationId;
    if (!departmentId || !designationId) {
      if (candidate.jobRequisitionId) {
        const job = await JobRequisition.findById(candidate.jobRequisitionId);
        if (job) {
          departmentId = departmentId || job.departmentId;
          designationId = designationId || job.designationId;
        }
      }
      if (!departmentId) {
        const dept = await Department.findOne({ organizationId: orgId });
        if (dept) departmentId = dept._id;
      }
      if (!designationId) {
        const desig = await Designation.findOne({ organizationId: orgId });
        if (desig) designationId = desig._id;
      }
    }

    const employeeCode = (data?.employeeCode || `EMP-${Date.now().toString().slice(-4)}`).toUpperCase();
    const joiningDate = data?.joiningDate ? new Date(data.joiningDate) : new Date();

    const employee = await Employee.create({
      organizationId: orgId,
      branchId: data?.branchId,
      departmentId,
      designationId,
      managerId: data?.managerId,
      userId: user._id,
      employeeCode,
      firstName: candidate.firstName,
      lastName: candidate.lastName,
      email: candidate.email.toLowerCase(),
      phone: candidate.phone,
      joiningDate,
      employmentType: "FULL_TIME",
      employmentStatus: "ACTIVE",
      skills: candidate.skills,
      address: { street: "", city: "", state: "", country: "", postalCode: "" },
      emergencyContact: { name: "", relationship: "", phone: "" },
      bankDetails: { bankName: "", accountName: "", accountNumber: "", routingOrIfsc: "" },
      taxDetails: { taxIdentificationNumber: "", ssnOrPan: "" },
    });

    user.employeeId = employee._id;
    await user.save();

    candidate.stage = "HIRED";
    candidate.hiredEmployeeId = employee._id;
    await candidate.save();

    if (candidate.jobRequisitionId) {
      await JobRequisition.findByIdAndUpdate(candidate.jobRequisitionId, { $inc: { hiredCount: 1 } });
    }

    try {
      await LeaveService.allocateInitialBalances(employee._id.toString(), orgId);
    } catch (e) {
      console.error("Error allocating leave balances on hire:", e);
    }

    try {
      const targetDate = new Date(joiningDate);
      targetDate.setDate(targetDate.getDate() + 30);
      await OnboardingService.create({
        organizationId: orgId as any,
        employeeId: employee._id,
        startDate: joiningDate,
        targetCompletionDate: targetDate,
      });
    } catch (e) {
      console.error("Error creating onboarding on hire:", e);
    }

    return { employee, user };
  }

  // Interviews
  public static async getInterviews(orgId: string, filters: any): Promise<IInterview[]> {
    const query: any = { organizationId: orgId };
    if (filters.candidateId) query.candidateId = filters.candidateId;
    if (filters.status) query.status = filters.status;
    return Interview.find(query).populate("candidateId jobRequisitionId interviewerIds").sort({ scheduledAt: 1 });
  }

  public static async scheduleInterview(data: Partial<IInterview>): Promise<IInterview> {
    return Interview.create(data);
  }

  public static async recordInterviewFeedback(id: string, feedback: any, orgId?: string): Promise<IInterview> {
    const query: any = { _id: id };
    if (orgId) query.organizationId = orgId;
    const interview = await Interview.findOneAndUpdate(
      query,
      { $set: { feedback: { ...feedback, submittedAt: new Date() }, status: "COMPLETED" } },
      { new: true }
    );
    if (!interview) throw ApiError.notFound("Interview not found");
    return interview;
  }

  // Offers
  public static async createOffer(data: Partial<IOfferLetter>): Promise<IOfferLetter> {
    return OfferLetter.create(data);
  }

  public static async getOffers(orgId: string): Promise<IOfferLetter[]> {
    return OfferLetter.find({ organizationId: orgId }).populate("candidateId jobRequisitionId designationId departmentId");
  }

  public static async updateOfferStatus(id: string, status: string, orgId?: string): Promise<IOfferLetter> {
    const query: any = { _id: id };
    if (orgId) query.organizationId = orgId;
    const offer = await OfferLetter.findOneAndUpdate(query, { $set: { status, decisionAt: new Date() } }, { new: true });
    if (!offer) throw ApiError.notFound("Offer letter not found");
    return offer;
  }
}
