import { writeRoute } from "./route_writer.mjs";

writeRoute("auth.routes.ts", `
import { Router } from "express";
import { AuthController } from "../controllers/AuthController.js";
import { authenticate } from "../middleware/auth.js";
import { authRateLimiter } from "../middleware/rateLimiter.js";

const router = Router();

router.post("/register", AuthController.register);
router.post("/login", authRateLimiter, AuthController.login);
router.post("/refresh", AuthController.refresh);
router.get("/me", authenticate, AuthController.me);
router.post("/change-password", authenticate, AuthController.changePassword);
router.post("/logout", authenticate, AuthController.logout);

export default router;
`);

writeRoute("organization.routes.ts", `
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
`);

writeRoute("branch.routes.ts", `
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
`);

writeRoute("department.routes.ts", `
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
`);

writeRoute("team.routes.ts", `
import { Router } from "express";
import { TeamController } from "../controllers/TeamController.js";
import { authenticate } from "../middleware/auth.js";
import { authorizeRoles } from "../middleware/rbac.js";
import { UserRole } from "../config/index.js";

const router = Router();

router.use(authenticate);

router.get("/", TeamController.getByOrg);
router.get("/:id", TeamController.getById);
router.post("/", authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.HR_ADMIN, UserRole.DEPARTMENT_MANAGER), TeamController.create);
router.put("/:id", authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.HR_ADMIN, UserRole.DEPARTMENT_MANAGER), TeamController.update);
router.delete("/:id", authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.HR_ADMIN), TeamController.delete);

export default router;
`);

writeRoute("designation.routes.ts", `
import { Router } from "express";
import { DesignationController } from "../controllers/DesignationController.js";
import { authenticate } from "../middleware/auth.js";
import { authorizeRoles } from "../middleware/rbac.js";
import { UserRole } from "../config/index.js";

const router = Router();

router.use(authenticate);

router.get("/", DesignationController.getByOrg);
router.get("/:id", DesignationController.getById);
router.post("/", authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.HR_ADMIN), DesignationController.create);
router.put("/:id", authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.HR_ADMIN), DesignationController.update);
router.delete("/:id", authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN), DesignationController.delete);

export default router;
`);

writeRoute("employee.routes.ts", `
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

export default router;
`);
