import { writeController } from "./controller_writer.mjs";

writeController("RecruitmentController.ts", `
import { Request, Response, NextFunction } from "express";
import { RecruitmentService } from "../services/RecruitmentService.js";

export class RecruitmentController {
  // Jobs
  public static async getJobs(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const orgId = (req.query.organizationId as string) || req.user?.organizationId;
      const jobs = await RecruitmentService.getJobs(orgId!, req.query);
      res.status(200).json({ success: true, data: jobs });
    } catch (err) {
      next(err);
    }
  }

  public static async getJobById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const job = await RecruitmentService.getJobById(req.params.id, req.user?.organizationId);
      res.status(200).json({ success: true, data: job });
    } catch (err) {
      next(err);
    }
  }

  public static async createJob(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const job = await RecruitmentService.createJob({ ...req.body, organizationId: req.user?.organizationId });
      res.status(201).json({ success: true, data: job });
    } catch (err) {
      next(err);
    }
  }

  public static async updateJob(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const job = await RecruitmentService.updateJob(req.params.id, req.body, req.user?.organizationId);
      res.status(200).json({ success: true, data: job });
    } catch (err) {
      next(err);
    }
  }

  // Candidates
  public static async getCandidates(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const orgId = (req.query.organizationId as string) || req.user?.organizationId;
      const cands = await RecruitmentService.getCandidates(orgId!, req.query);
      res.status(200).json({ success: true, data: cands });
    } catch (err) {
      next(err);
    }
  }

  public static async getCandidateById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const cand = await RecruitmentService.getCandidateById(req.params.id, req.user?.organizationId);
      res.status(200).json({ success: true, data: cand });
    } catch (err) {
      next(err);
    }
  }

  public static async createCandidate(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const cand = await RecruitmentService.createCandidate({ ...req.body, organizationId: req.user?.organizationId });
      res.status(201).json({ success: true, data: cand });
    } catch (err) {
      next(err);
    }
  }

  public static async updateCandidateStage(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const cand = await RecruitmentService.updateCandidateStage(
        req.params.id,
        req.body.stage,
        req.body.notes,
        req.user?.organizationId
      );
      res.status(200).json({ success: true, data: cand });
    } catch (err) {
      next(err);
    }
  }

  public static async hireCandidate(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const result = await RecruitmentService.hireCandidate(req.params.id, req.body, req.user!.organizationId!);
      res.status(200).json({ success: true, data: result, message: "Candidate successfully hired and employee created" });
    } catch (err) {
      next(err);
    }
  }

  // Interviews
  public static async getInterviews(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const orgId = (req.query.organizationId as string) || req.user?.organizationId;
      const interviews = await RecruitmentService.getInterviews(orgId!, req.query);
      res.status(200).json({ success: true, data: interviews });
    } catch (err) {
      next(err);
    }
  }

  public static async scheduleInterview(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const interview = await RecruitmentService.scheduleInterview({ ...req.body, organizationId: req.user?.organizationId });
      res.status(201).json({ success: true, data: interview });
    } catch (err) {
      next(err);
    }
  }

  public static async recordInterviewFeedback(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const interview = await RecruitmentService.recordInterviewFeedback(req.params.id, req.body, req.user?.organizationId);
      res.status(200).json({ success: true, data: interview });
    } catch (err) {
      next(err);
    }
  }

  // Offers
  public static async getOffers(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const orgId = (req.query.organizationId as string) || req.user?.organizationId;
      const offers = await RecruitmentService.getOffers(orgId!);
      res.status(200).json({ success: true, data: offers });
    } catch (err) {
      next(err);
    }
  }

  public static async createOffer(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const offer = await RecruitmentService.createOffer({ ...req.body, organizationId: req.user?.organizationId });
      res.status(201).json({ success: true, data: offer });
    } catch (err) {
      next(err);
    }
  }

  public static async updateOfferStatus(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const offer = await RecruitmentService.updateOfferStatus(req.params.id, req.body.status, req.user?.organizationId);
      res.status(200).json({ success: true, data: offer });
    } catch (err) {
      next(err);
    }
  }
}
`);

writeController("OnboardingController.ts", `
import { Request, Response, NextFunction } from "express";
import { OnboardingService } from "../services/OnboardingService.js";

export class OnboardingController {
  public static async getByOrg(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const orgId = (req.query.organizationId as string) || req.user?.organizationId;
      const list = await OnboardingService.getByOrg(orgId!);
      res.status(200).json({ success: true, data: list });
    } catch (err) {
      next(err);
    }
  }

  public static async getByEmployeeId(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const empId = req.params.employeeId || req.user?.employeeId;
      const ob = await OnboardingService.getByEmployeeId(empId!, req.user?.organizationId);
      res.status(200).json({ success: true, data: ob });
    } catch (err) {
      next(err);
    }
  }

  public static async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const ob = await OnboardingService.create({ ...req.body, organizationId: req.user?.organizationId });
      res.status(201).json({ success: true, data: ob });
    } catch (err) {
      next(err);
    }
  }

  public static async toggleChecklistItem(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { onboardingId, itemId } = req.params;
      const { isCompleted } = req.body;
      const ob = await OnboardingService.toggleChecklistItem(onboardingId, itemId, isCompleted, req.user?.employeeId);
      res.status(200).json({ success: true, data: ob });
    } catch (err) {
      next(err);
    }
  }
}
`);

writeController("AttendanceController.ts", `
import { Request, Response, NextFunction } from "express";
import { AttendanceService } from "../services/AttendanceService.js";

export class AttendanceController {
  public static async checkIn(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const empId = req.user!.employeeId!;
      const orgId = req.user!.organizationId!;
      const ip = req.ip || req.socket.remoteAddress;
      const record = await AttendanceService.checkIn(empId, orgId, ip, req.body.notes);
      res.status(200).json({ success: true, data: record, message: "Clock-in successful" });
    } catch (err) {
      next(err);
    }
  }

  public static async checkOut(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const empId = req.user!.employeeId!;
      const orgId = req.user!.organizationId!;
      const ip = req.ip || req.socket.remoteAddress;
      const record = await AttendanceService.checkOut(empId, orgId, ip);
      res.status(200).json({ success: true, data: record, message: "Clock-out successful" });
    } catch (err) {
      next(err);
    }
  }

  public static async getTodayStatus(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const empId = req.params.employeeId || req.user?.employeeId;
      const orgId = req.user!.organizationId!;
      const status = await AttendanceService.getTodayStatus(empId!, orgId);
      res.status(200).json({ success: true, data: status });
    } catch (err) {
      next(err);
    }
  }

  public static async getHistory(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const empId = req.params.employeeId || req.user?.employeeId;
      const orgId = req.user!.organizationId!;
      const month = req.query.month ? parseInt(req.query.month as string, 10) : undefined;
      const year = req.query.year ? parseInt(req.query.year as string, 10) : undefined;
      const history = await AttendanceService.getHistory(empId!, orgId, month, year);
      res.status(200).json({ success: true, data: history });
    } catch (err) {
      next(err);
    }
  }

  public static async getOrgAttendance(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const orgId = req.user!.organizationId!;
      const date = req.query.date ? new Date(req.query.date as string) : new Date();
      const departmentId = req.query.departmentId as string;
      const records = await AttendanceService.getOrgAttendance(orgId, date, departmentId);
      res.status(200).json({ success: true, data: records });
    } catch (err) {
      next(err);
    }
  }

  public static async requestCorrection(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const corr = await AttendanceService.requestCorrection({
        ...req.body,
        employeeId: req.user?.employeeId,
        organizationId: req.user?.organizationId,
      });
      res.status(201).json({ success: true, data: corr });
    } catch (err) {
      next(err);
    }
  }

  public static async getCorrections(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const list = await AttendanceService.getCorrections(req.user!.organizationId!, req.query.status as string);
      res.status(200).json({ success: true, data: list });
    } catch (err) {
      next(err);
    }
  }

  public static async reviewCorrection(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { status, comment } = req.body;
      const corr = await AttendanceService.reviewCorrection(req.params.id, status, req.user!.employeeId!, comment);
      res.status(200).json({ success: true, data: corr });
    } catch (err) {
      next(err);
    }
  }
}
`);

writeController("LeaveController.ts", `
import { Request, Response, NextFunction } from "express";
import { LeaveService } from "../services/LeaveService.js";

export class LeaveController {
  public static async getLeaveTypes(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const orgId = (req.query.organizationId as string) || req.user?.organizationId;
      const types = await LeaveService.getLeaveTypes(orgId!);
      res.status(200).json({ success: true, data: types });
    } catch (err) {
      next(err);
    }
  }

  public static async createLeaveType(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const lt = await LeaveService.createLeaveType({ ...req.body, organizationId: req.user?.organizationId });
      res.status(201).json({ success: true, data: lt });
    } catch (err) {
      next(err);
    }
  }

  public static async getBalances(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const empId = req.params.employeeId || req.user?.employeeId;
      const orgId = req.user!.organizationId!;
      const year = req.query.year ? parseInt(req.query.year as string, 10) : new Date().getFullYear();
      const balances = await LeaveService.getBalances(empId!, orgId, year);
      res.status(200).json({ success: true, data: balances });
    } catch (err) {
      next(err);
    }
  }

  public static async applyLeave(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const leave = await LeaveService.applyLeave({
        ...req.body,
        employeeId: req.user!.employeeId!,
        organizationId: req.user!.organizationId!,
      });
      res.status(201).json({ success: true, data: leave });
    } catch (err) {
      next(err);
    }
  }

  public static async approveByManager(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const leave = await LeaveService.approveByManager(req.params.id, req.user!.employeeId!, req.body.comment);
      res.status(200).json({ success: true, data: leave });
    } catch (err) {
      next(err);
    }
  }

  public static async approveByHr(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const leave = await LeaveService.approveByHr(req.params.id, req.user!.employeeId!, req.body.comment);
      res.status(200).json({ success: true, data: leave });
    } catch (err) {
      next(err);
    }
  }

  public static async reject(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const isHr = req.user?.role.includes("HR");
      const leave = await LeaveService.reject(req.params.id, req.user!.employeeId!, isHr, req.body.comment);
      res.status(200).json({ success: true, data: leave });
    } catch (err) {
      next(err);
    }
  }

  public static async getLeaveCalendar(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const orgId = req.user!.organizationId!;
      const month = req.query.month ? parseInt(req.query.month as string, 10) : new Date().getMonth() + 1;
      const year = req.query.year ? parseInt(req.query.year as string, 10) : new Date().getFullYear();
      const calendar = await LeaveService.getLeaveCalendar(orgId, month, year);
      res.status(200).json({ success: true, data: calendar });
    } catch (err) {
      next(err);
    }
  }
}
`);

writeController("ShiftController.ts", `
import { Request, Response, NextFunction } from "express";
import { ShiftService } from "../services/ShiftService.js";

export class ShiftController {
  public static async getShifts(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const orgId = (req.query.organizationId as string) || req.user?.organizationId;
      const shifts = await ShiftService.getShifts(orgId!);
      res.status(200).json({ success: true, data: shifts });
    } catch (err) {
      next(err);
    }
  }

  public static async createShift(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const shift = await ShiftService.createShift({ ...req.body, organizationId: req.user?.organizationId });
      res.status(201).json({ success: true, data: shift });
    } catch (err) {
      next(err);
    }
  }

  public static async getAssignments(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const orgId = (req.query.organizationId as string) || req.user?.organizationId;
      const list = await ShiftService.getAssignments(orgId!, req.query);
      res.status(200).json({ success: true, data: list });
    } catch (err) {
      next(err);
    }
  }

  public static async assignShift(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const assignment = await ShiftService.assignShift({ ...req.body, organizationId: req.user?.organizationId });
      res.status(201).json({ success: true, data: assignment });
    } catch (err) {
      next(err);
    }
  }

  public static async requestSwap(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const swap = await ShiftService.requestSwap({
        ...req.body,
        requesterEmployeeId: req.user?.employeeId,
        organizationId: req.user?.organizationId,
      });
      res.status(201).json({ success: true, data: swap });
    } catch (err) {
      next(err);
    }
  }

  public static async getSwapRequests(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const swaps = await ShiftService.getSwapRequests(req.user!.organizationId!);
      res.status(200).json({ success: true, data: swaps });
    } catch (err) {
      next(err);
    }
  }

  public static async reviewSwap(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const swap = await ShiftService.reviewSwap(req.params.id, req.body.status, req.user!.employeeId!);
      res.status(200).json({ success: true, data: swap });
    } catch (err) {
      next(err);
    }
  }
}
`);

writeController("PayrollController.ts", `
import { Request, Response, NextFunction } from "express";
import { PayrollService } from "../services/PayrollService.js";

export class PayrollController {
  public static async getStructures(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const orgId = (req.query.organizationId as string) || req.user?.organizationId;
      const structures = await PayrollService.getStructures(orgId!);
      res.status(200).json({ success: true, data: structures });
    } catch (err) {
      next(err);
    }
  }

  public static async createStructure(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const structure = await PayrollService.createStructure({ ...req.body, organizationId: req.user?.organizationId });
      res.status(201).json({ success: true, data: structure });
    } catch (err) {
      next(err);
    }
  }

  public static async assignSalary(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const salary = await PayrollService.assignEmployeeSalary({ ...req.body, organizationId: req.user?.organizationId });
      res.status(200).json({ success: true, data: salary });
    } catch (err) {
      next(err);
    }
  }

  public static async getEmployeeSalary(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const empId = req.params.employeeId || req.user?.employeeId;
      const salary = await PayrollService.getEmployeeSalary(empId!, req.user?.organizationId);
      res.status(200).json({ success: true, data: salary });
    } catch (err) {
      next(err);
    }
  }

  public static async getCycles(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const orgId = (req.query.organizationId as string) || req.user?.organizationId;
      const cycles = await PayrollService.getCycles(orgId!);
      res.status(200).json({ success: true, data: cycles });
    } catch (err) {
      next(err);
    }
  }

  public static async createCycle(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const cycle = await PayrollService.createCycle({ ...req.body, organizationId: req.user?.organizationId });
      res.status(201).json({ success: true, data: cycle });
    } catch (err) {
      next(err);
    }
  }

  public static async calculateCycle(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const cycle = await PayrollService.calculateCycle(req.params.id, req.user!.organizationId!);
      res.status(200).json({ success: true, data: cycle });
    } catch (err) {
      next(err);
    }
  }

  public static async approveCycle(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const cycle = await PayrollService.approveCycle(req.params.id, req.user!.employeeId!);
      res.status(200).json({ success: true, data: cycle });
    } catch (err) {
      next(err);
    }
  }

  public static async processCycle(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const cycle = await PayrollService.processCycle(req.params.id, req.user!.employeeId!);
      res.status(200).json({ success: true, data: cycle });
    } catch (err) {
      next(err);
    }
  }

  public static async getPayslips(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const payslips = await PayrollService.getPayslips(req.params.cycleId);
      res.status(200).json({ success: true, data: payslips });
    } catch (err) {
      next(err);
    }
  }

  public static async getEmployeePayslips(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const empId = req.params.employeeId || req.user?.employeeId;
      const payslips = await PayrollService.getEmployeePayslips(empId!, req.user?.organizationId);
      res.status(200).json({ success: true, data: payslips });
    } catch (err) {
      next(err);
    }
  }
}
`);
