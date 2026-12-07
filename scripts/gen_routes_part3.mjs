import { writeRoute } from "./route_writer.mjs";

writeRoute("performance.routes.ts", `
import { Router } from "express";
import { PerformanceController } from "../controllers/PerformanceController.js";
import { authenticate } from "../middleware/auth.js";
import { authorizeRoles } from "../middleware/rbac.js";
import { UserRole } from "../config/index.js";

const router = Router();

router.use(authenticate);

router.get("/cycles", PerformanceController.getCycles);
router.post("/cycles", authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.HR_ADMIN), PerformanceController.createCycle);
router.get("/goals", PerformanceController.getGoals);
router.post("/goals", PerformanceController.createGoal);
router.patch("/goals/:id", PerformanceController.updateGoalProgress);
router.get("/reviews", PerformanceController.getReviews);
router.post("/reviews", PerformanceController.submitReview);

export default router;
`);

writeRoute("training.routes.ts", `
import { Router } from "express";
import { TrainingController } from "../controllers/TrainingController.js";
import { authenticate } from "../middleware/auth.js";
import { authorizeRoles } from "../middleware/rbac.js";
import { UserRole } from "../config/index.js";

const router = Router();

router.use(authenticate);

router.get("/courses", TrainingController.getCourses);
router.post("/courses", authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.HR_ADMIN, UserRole.HR_MANAGER), TrainingController.createCourse);
router.post("/courses/:courseId/enroll", TrainingController.enrollEmployee);
router.get("/my-enrollments", TrainingController.getEmployeeEnrollments);
router.get("/enrollments/:employeeId", TrainingController.getEmployeeEnrollments);
router.patch("/enrollments/:id", TrainingController.updateEnrollment);

export default router;
`);

writeRoute("asset.routes.ts", `
import { Router } from "express";
import { AssetController } from "../controllers/AssetController.js";
import { authenticate } from "../middleware/auth.js";
import { authorizeRoles } from "../middleware/rbac.js";
import { UserRole } from "../config/index.js";

const router = Router();

router.use(authenticate);

router.get("/", AssetController.getAssets);
router.get("/my", AssetController.getEmployeeAssets);
router.get("/:id", AssetController.getAssetById);
router.post("/", authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.HR_ADMIN), AssetController.createAsset);
router.post("/:id/assign", authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.HR_ADMIN), AssetController.assignAsset);
router.post("/:id/return", authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.HR_ADMIN), AssetController.returnAsset);

export default router;
`);

writeRoute("expense.routes.ts", `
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
`);

writeRoute("travel.routes.ts", `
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
`);

writeRoute("document.routes.ts", `
import { Router } from "express";
import { DocumentController } from "../controllers/DocumentController.js";
import { authenticate } from "../middleware/auth.js";
import { authorizeRoles } from "../middleware/rbac.js";
import { UserRole } from "../config/index.js";

const router = Router();

router.use(authenticate);

router.get("/", DocumentController.getDocuments);
router.post("/", DocumentController.createDocument);
router.patch("/:id/verify", authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.HR_ADMIN, UserRole.HR_MANAGER), DocumentController.verifyDocument);
router.delete("/:id", authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.HR_ADMIN), DocumentController.deleteDocument);

export default router;
`);

writeRoute("helpdesk.routes.ts", `
import { Router } from "express";
import { HelpdeskController } from "../controllers/HelpdeskController.js";
import { authenticate } from "../middleware/auth.js";

const router = Router();

router.use(authenticate);

router.get("/", HelpdeskController.getTickets);
router.get("/:id", HelpdeskController.getTicketById);
router.post("/", HelpdeskController.createTicket);
router.post("/:id/messages", HelpdeskController.addMessage);
router.patch("/:id/resolve", HelpdeskController.resolveTicket);

export default router;
`);
