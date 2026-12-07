import { writeRoute } from "./route_writer.mjs";

writeRoute("recruitment.routes.ts", `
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
router.post("/interviews/:id/feedback", RecruitmentController.recordFeedback);

// Offers
router.get("/offers", RecruitmentController.getOffers);
router.post("/offers", RecruitmentController.createOffer);
router.patch("/offers/:id/status", RecruitmentController.updateOfferStatus);

export default router;
`);

writeRoute("onboarding.routes.ts", `
import { Router } from "express";
import { OnboardingController } from "../controllers/OnboardingController.js";
import { authenticate } from "../middleware/auth.js";
import { authorizeRoles } from "../middleware/rbac.js";
import { UserRole } from "../config/index.js";

const router = Router();

router.use(authenticate);

router.get("/", OnboardingController.getByOrg);
router.get("/my", OnboardingController.getByEmployeeId);
router.get("/employee/:employeeId", OnboardingController.getByEmployeeId);
router.post("/", authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.HR_ADMIN, UserRole.HR_MANAGER), OnboardingController.create);
router.patch("/:onboardingId/items/:itemId", OnboardingController.toggleChecklistItem);

export default router;
`);

writeRoute("attendance.routes.ts", `
import { Router } from "express";
import { AttendanceController } from "../controllers/AttendanceController.js";
import { authenticate } from "../middleware/auth.js";
import { authorizeRoles } from "../middleware/rbac.js";
import { UserRole, ModuleName } from "../config/index.js";
import { auditLogMiddleware } from "../middleware/auditLogger.js";

const router = Router();

router.use(authenticate);

router.post("/check-in", AttendanceController.checkIn);
router.post("/check-out", AttendanceController.checkOut);
router.get("/today", AttendanceController.getTodayStatus);
router.get("/my-history", AttendanceController.getHistory);
router.get("/employee/:employeeId", AttendanceController.getHistory);
router.get("/organization", authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.HR_ADMIN, UserRole.HR_MANAGER, UserRole.DEPARTMENT_MANAGER), AttendanceController.getOrgAttendance);

// Corrections
router.post("/corrections", AttendanceController.requestCorrection);
router.get("/corrections", AttendanceController.getCorrections);
router.patch(
  "/corrections/:id/review",
  authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.HR_ADMIN, UserRole.DEPARTMENT_MANAGER),
  auditLogMiddleware(ModuleName.ATTENDANCE, "review_correction", "AttendanceCorrection"),
  AttendanceController.reviewCorrection
);

export default router;
`);

writeRoute("leave.routes.ts", `
import { Router } from "express";
import { LeaveController } from "../controllers/LeaveController.js";
import { authenticate } from "../middleware/auth.js";
import { authorizeRoles } from "../middleware/rbac.js";
import { UserRole, ModuleName } from "../config/index.js";
import { auditLogMiddleware } from "../middleware/auditLogger.js";

const router = Router();

router.use(authenticate);

router.get("/types", LeaveController.getLeaveTypes);
router.post("/types", authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.HR_ADMIN), LeaveController.createLeaveType);
router.get("/balances", LeaveController.getBalances);
router.get("/balances/:employeeId", LeaveController.getBalances);
router.post("/apply", LeaveController.applyLeave);
router.patch(
  "/:id/manager-approve",
  authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.DEPARTMENT_MANAGER, UserRole.HR_ADMIN),
  auditLogMiddleware(ModuleName.LEAVES, "manager_approve", "LeaveRequest"),
  LeaveController.approveByManager
);
router.patch(
  "/:id/hr-approve",
  authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.HR_ADMIN, UserRole.HR_MANAGER),
  auditLogMiddleware(ModuleName.LEAVES, "hr_approve", "LeaveRequest"),
  LeaveController.approveByHr
);
router.patch("/:id/reject", LeaveController.reject);
router.get("/calendar", LeaveController.getLeaveCalendar);

export default router;
`);

writeRoute("shift.routes.ts", `
import { Router } from "express";
import { ShiftController } from "../controllers/ShiftController.js";
import { authenticate } from "../middleware/auth.js";
import { authorizeRoles } from "../middleware/rbac.js";
import { UserRole } from "../config/index.js";

const router = Router();

router.use(authenticate);

router.get("/", ShiftController.getShifts);
router.post("/", authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.HR_ADMIN), ShiftController.createShift);
router.get("/assignments", ShiftController.getAssignments);
router.post("/assignments", authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.HR_ADMIN, UserRole.DEPARTMENT_MANAGER), ShiftController.assignShift);
router.post("/swaps", ShiftController.requestSwap);
router.get("/swaps", ShiftController.getSwapRequests);
router.patch("/swaps/:id", authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.HR_ADMIN, UserRole.DEPARTMENT_MANAGER), ShiftController.reviewSwap);

export default router;
`);

writeRoute("payroll.routes.ts", `
import { Router } from "express";
import { PayrollController } from "../controllers/PayrollController.js";
import { authenticate } from "../middleware/auth.js";
import { authorizeRoles } from "../middleware/rbac.js";
import { UserRole, ModuleName } from "../config/index.js";
import { auditLogMiddleware } from "../middleware/auditLogger.js";

const router = Router();

router.use(authenticate);

// Salary structures
router.get("/structures", PayrollController.getStructures);
router.post("/structures", authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.PAYROLL_ADMIN), PayrollController.createStructure);
router.post("/assign-salary", authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.PAYROLL_ADMIN, UserRole.HR_ADMIN), PayrollController.assignSalary);
router.get("/salary/:employeeId", PayrollController.getEmployeeSalary);

// Payroll cycles
router.get("/cycles", PayrollController.getCycles);
router.post("/cycles", authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.PAYROLL_ADMIN), PayrollController.createCycle);
router.post(
  "/cycles/:id/calculate",
  authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.PAYROLL_ADMIN),
  auditLogMiddleware(ModuleName.PAYROLL, "calculate", "PayrollCycle"),
  PayrollController.calculateCycle
);
router.post(
  "/cycles/:id/approve",
  authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.FINANCE_MANAGER, UserRole.PAYROLL_ADMIN),
  auditLogMiddleware(ModuleName.PAYROLL, "approve", "PayrollCycle"),
  PayrollController.approveCycle
);
router.post(
  "/cycles/:id/process",
  authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.PAYROLL_ADMIN),
  auditLogMiddleware(ModuleName.PAYROLL, "process", "PayrollCycle"),
  PayrollController.processCycle
);

// Payslips
router.get("/cycles/:cycleId/payslips", PayrollController.getPayslips);
router.get("/payslips/my", PayrollController.getEmployeePayslips);
router.get("/payslips/employee/:employeeId", PayrollController.getEmployeePayslips);

export default router;
`);
