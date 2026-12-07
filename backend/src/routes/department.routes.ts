import { Router } from "express";
import { DepartmentController } from "../controllers/DepartmentController.js";
import { authenticate } from "../middleware/auth.js";
import { authorizeRoles } from "../middleware/rbac.js";
import { UserRole, ModuleName } from "../config/index.js";
import { auditLogMiddleware } from "../middleware/auditLogger.js";

const router = Router();

router.use(authenticate);

router.get("/", DepartmentController.getByOrg);
router.get("/:id", DepartmentController.getById);
router.post(
  "/",
  authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.HR_ADMIN),
  auditLogMiddleware(ModuleName.DEPARTMENTS, "create", "Department"),
  DepartmentController.create
);
router.put(
  "/:id",
  authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.HR_ADMIN),
  auditLogMiddleware(ModuleName.DEPARTMENTS, "update", "Department"),
  DepartmentController.update
);
router.delete(
  "/:id",
  authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN),
  auditLogMiddleware(ModuleName.DEPARTMENTS, "delete", "Department"),
  DepartmentController.delete
);

export default router;
