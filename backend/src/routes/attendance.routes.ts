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
router.get("/my", AttendanceController.getHistory);
router.get("/my-history", AttendanceController.getHistory);
router.get("/employee/:employeeId", AttendanceController.getHistory);
router.get("/organization", authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.HR_ADMIN, UserRole.HR_MANAGER, UserRole.DEPARTMENT_MANAGER), AttendanceController.getOrgAttendance);

// Corrections
router.post("/corrections", AttendanceController.requestCorrection);
router.get("/corrections", AttendanceController.getCorrections);
router.post("/corrections/:id/approve", (req, res, next) => {
  req.body.status = "APPROVED";
  req.body.comment = req.body.reviewNotes || req.body.comment || "Approved";
  return AttendanceController.reviewCorrection(req, res, next);
});
router.post("/corrections/:id/reject", (req, res, next) => {
  req.body.status = "REJECTED";
  req.body.comment = req.body.reviewNotes || req.body.comment || "Rejected";
  return AttendanceController.reviewCorrection(req, res, next);
});
router.patch(
  "/corrections/:id/review",
  authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.HR_ADMIN, UserRole.DEPARTMENT_MANAGER),
  auditLogMiddleware(ModuleName.ATTENDANCE, "review_correction", "AttendanceCorrection"),
  AttendanceController.reviewCorrection
);

export default router;
