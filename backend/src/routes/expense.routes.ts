import { Router } from "express";
import { ExpenseController } from "../controllers/ExpenseController.js";
import { authenticate } from "../middleware/auth.js";
import { authorizeRoles } from "../middleware/rbac.js";
import { UserRole, ModuleName } from "../config/index.js";
import { auditLogMiddleware } from "../middleware/auditLogger.js";

const router = Router();

router.use(authenticate);

router.get("/", ExpenseController.getClaims);
router.post("/", ExpenseController.createClaim);
router.patch(
  "/:id/manager-approve",
  authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.DEPARTMENT_MANAGER, UserRole.HR_ADMIN),
  auditLogMiddleware(ModuleName.EXPENSES, "manager_approve", "ExpenseClaim"),
  ExpenseController.approveManager
);
router.patch(
  "/:id/finance-approve",
  authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.FINANCE_MANAGER),
  auditLogMiddleware(ModuleName.EXPENSES, "finance_approve", "ExpenseClaim"),
  ExpenseController.approveFinance
);
router.patch(
  "/:id/reimburse",
  authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.FINANCE_MANAGER),
  auditLogMiddleware(ModuleName.EXPENSES, "reimburse", "ExpenseClaim"),
  ExpenseController.markReimbursed
);
router.patch("/:id/reject", ExpenseController.reject);

export default router;
