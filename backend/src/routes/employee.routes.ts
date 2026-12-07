import { Router } from "express";
import { EmployeeController } from "../controllers/EmployeeController.js";
import { authenticate } from "../middleware/auth.js";
import { authorizeRoles } from "../middleware/rbac.js";
import { UserRole, ModuleName } from "../config/index.js";
import { auditLogMiddleware } from "../middleware/auditLogger.js";

const router = Router();

router.use(authenticate);

router.get("/", EmployeeController.getAll);
router.get("/me", EmployeeController.getMe);
router.get("/export/csv", EmployeeController.exportCsv);
router.get("/:id", EmployeeController.getById);
router.post(
  "/",
  authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.HR_ADMIN, UserRole.HR_MANAGER),
  auditLogMiddleware(ModuleName.EMPLOYEES, "create", "Employee"),
  EmployeeController.create
);
router.put(
  "/:id",
  authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.HR_ADMIN, UserRole.HR_MANAGER, UserRole.EMPLOYEE),
  auditLogMiddleware(ModuleName.EMPLOYEES, "update", "Employee"),
  EmployeeController.update
);
router.patch(
  "/:id/deactivate",
  authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.HR_ADMIN),
  auditLogMiddleware(ModuleName.EMPLOYEES, "deactivate", "Employee"),
  EmployeeController.deactivate
);
router.delete(
  "/:id",
  authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.HR_ADMIN),
  auditLogMiddleware(ModuleName.EMPLOYEES, "deactivate", "Employee"),
  EmployeeController.deactivate
);

export default router;
