import { Router } from "express";
import { ReportController } from "../controllers/ReportController.js";
import { authenticate } from "../middleware/auth.js";
import { authorizeRoles } from "../middleware/rbac.js";
import { UserRole } from "../config/index.js";

const router = Router();

router.use(authenticate);

router.get("/headcount", authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.HR_ADMIN, UserRole.HR_MANAGER, UserRole.AUDITOR), ReportController.getHeadcountSummary);
router.get("/payroll", authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.PAYROLL_ADMIN, UserRole.FINANCE_MANAGER, UserRole.AUDITOR), ReportController.getPayrollReport);

export default router;
