import { Router } from "express";
import { BranchController } from "../controllers/BranchController.js";
import { authenticate } from "../middleware/auth.js";
import { authorizeRoles } from "../middleware/rbac.js";
import { UserRole, ModuleName } from "../config/index.js";
import { auditLogMiddleware } from "../middleware/auditLogger.js";

const router = Router();

router.use(authenticate);

router.get("/", BranchController.getByOrg);
router.get("/:id", BranchController.getById);
router.post(
  "/",
  authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.HR_ADMIN),
  auditLogMiddleware(ModuleName.ORGANIZATIONS, "create", "Branch"),
  BranchController.create
);
router.put(
  "/:id",
  authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.HR_ADMIN),
  auditLogMiddleware(ModuleName.ORGANIZATIONS, "update", "Branch"),
  BranchController.update
);
router.delete(
  "/:id",
  authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN),
  auditLogMiddleware(ModuleName.ORGANIZATIONS, "delete", "Branch"),
  BranchController.delete
);

export default router;
