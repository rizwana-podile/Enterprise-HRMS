import { Router } from "express";
import { RecruitmentController } from "../controllers/RecruitmentController.js";
import { authenticate } from "../middleware/auth.js";
import { authorizeRoles } from "../middleware/rbac.js";
import { UserRole, ModuleName } from "../config/index.js";
import { auditLogMiddleware } from "../middleware/auditLogger.js";

const router = Router();

router.use(authenticate);

// Jobs
router.get("/jobs", RecruitmentController.getJobs);
router.get("/jobs/:id", RecruitmentController.getJobById);
router.post(
  "/jobs",
  authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.HR_ADMIN, UserRole.RECRUITER),
  auditLogMiddleware(ModuleName.RECRUITMENT, "create", "JobRequisition"),
  RecruitmentController.createJob
);
router.put(
  "/jobs/:id",
  authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.HR_ADMIN, UserRole.RECRUITER),
  auditLogMiddleware(ModuleName.RECRUITMENT, "update", "JobRequisition"),
  RecruitmentController.updateJob
);

// Candidates
router.get("/candidates", RecruitmentController.getCandidates);
router.get("/candidates/:id", RecruitmentController.getCandidateById);
router.post("/candidates", RecruitmentController.createCandidate);
router.patch(
  "/candidates/:id/stage",
  authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.HR_ADMIN, UserRole.HR_MANAGER, UserRole.RECRUITER),
  RecruitmentController.updateCandidateStage
);
router.post(
  "/candidates/:id/hire",
  authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.HR_ADMIN, UserRole.HR_MANAGER, UserRole.RECRUITER),
  auditLogMiddleware(ModuleName.RECRUITMENT, "hire", "Candidate"),
  RecruitmentController.hireCandidate
);

// Interviews
router.get("/interviews", RecruitmentController.getInterviews);
router.post("/interviews", RecruitmentController.scheduleInterview);
router.post("/interviews/:id/feedback", RecruitmentController.recordInterviewFeedback);

// Offers
router.get("/offers", RecruitmentController.getOffers);
router.post("/offers", RecruitmentController.createOffer);
router.patch("/offers/:id/status", RecruitmentController.updateOfferStatus);

export default router;
