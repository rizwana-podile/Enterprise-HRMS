import { Router } from "express";
import { TravelController } from "../controllers/TravelController.js";
import { authenticate } from "../middleware/auth.js";
import { authorizeRoles } from "../middleware/rbac.js";
import { UserRole, ModuleName } from "../config/index.js";
import { auditLogMiddleware } from "../middleware/auditLogger.js";

const router = Router();

router.use(authenticate);

router.get("/", TravelController.getRequests);
router.post("/", TravelController.createRequest);
router.patch(
  "/:id/manager-approve",
  authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.DEPARTMENT_MANAGER, UserRole.HR_ADMIN),
  auditLogMiddleware(ModuleName.TRAVEL, "manager_approve", "TravelRequest"),
  TravelController.approveManager
);
router.patch(
  "/:id/finance-approve",
  authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.FINANCE_MANAGER),
  auditLogMiddleware(ModuleName.TRAVEL, "finance_approve", "TravelRequest"),
  TravelController.approveFinance
);

export default router;
