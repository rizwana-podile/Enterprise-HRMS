import { Router } from "express";
import { OrganizationController } from "../controllers/OrganizationController.js";
import { authenticate } from "../middleware/auth.js";
import { authorizeRoles } from "../middleware/rbac.js";
import { UserRole, ModuleName } from "../config/index.js";
import { auditLogMiddleware } from "../middleware/auditLogger.js";

const router = Router();

router.use(authenticate);

router.get("/", OrganizationController.getAll);
router.get("/:id", OrganizationController.getById);
router.get("/:id/hierarchy", OrganizationController.getHierarchy);
router.post(
  "/",
  authorizeRoles(UserRole.SUPER_ADMIN),
  auditLogMiddleware(ModuleName.ORGANIZATIONS, "create", "Organization"),
  OrganizationController.create
);
router.put(
  "/:id",
  authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN),
  auditLogMiddleware(ModuleName.ORGANIZATIONS, "update", "Organization"),
  OrganizationController.update
);

export default router;
