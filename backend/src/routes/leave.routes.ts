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
router.get("/balances/my", LeaveController.getBalances);
router.get("/balances/:employeeId", LeaveController.getBalances);
router.get("/requests", LeaveController.getRequests);
router.post("/requests", LeaveController.applyLeave);
router.post("/requests/:id/approve", LeaveController.approveByManager);
router.post("/requests/:id/reject", LeaveController.reject);
router.post("/:id/approve", LeaveController.approveByManager);
router.post("/:id/reject", LeaveController.reject);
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
