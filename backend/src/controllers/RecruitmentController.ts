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
