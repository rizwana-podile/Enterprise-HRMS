import { writeRoute } from "./route_writer.mjs";

writeRoute("announcement.routes.ts", `
import { Router } from "express";
import { AnnouncementController } from "../controllers/AnnouncementController.js";
import { authenticate } from "../middleware/auth.js";
import { authorizeRoles } from "../middleware/rbac.js";
import { UserRole } from "../config/index.js";

const router = Router();

router.use(authenticate);

router.get("/", AnnouncementController.getAnnouncements);
router.post("/", authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.HR_ADMIN, UserRole.HR_MANAGER), AnnouncementController.createAnnouncement);
router.post("/:id/read", AnnouncementController.markAsRead);

export default router;
`);

writeRoute("policy.routes.ts", `
import { Router } from "express";
import { CompanyPolicyController } from "../controllers/CompanyPolicyController.js";
import { authenticate } from "../middleware/auth.js";
import { authorizeRoles } from "../middleware/rbac.js";
import { UserRole } from "../config/index.js";

const router = Router();

router.use(authenticate);

router.get("/", CompanyPolicyController.getPolicies);
router.post("/", authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.HR_ADMIN), CompanyPolicyController.createPolicy);
router.post("/:id/acknowledge", CompanyPolicyController.acknowledgePolicy);

export default router;
`);

writeRoute("notification.routes.ts", `
import { Router } from "express";
import { NotificationController } from "../controllers/NotificationController.js";
import { authenticate } from "../middleware/auth.js";

const router = Router();

router.use(authenticate);

router.get("/", NotificationController.getNotifications);
router.patch("/:id/read", NotificationController.markAsRead);
router.post("/read-all", NotificationController.markAllAsRead);

export default router;
`);

writeRoute("audit.routes.ts", `
import { Router } from "express";
import { AuditController } from "../controllers/AuditController.js";
import { authenticate } from "../middleware/auth.js";
import { authorizeRoles } from "../middleware/rbac.js";
import { UserRole } from "../config/index.js";

const router = Router();

router.use(authenticate);

router.get("/", authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.AUDITOR), AuditController.getLogs);

export default router;
`);

writeRoute("report.routes.ts", `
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
`);

writeRoute("dashboard.routes.ts", `
import { Router } from "express";
import { DashboardController } from "../controllers/DashboardController.js";
import { authenticate } from "../middleware/auth.js";

const router = Router();

router.use(authenticate);

router.get("/metrics", DashboardController.getMetrics);

export default router;
`);

writeRoute("upload.routes.ts", `
import { Router, Request, Response } from "express";
import { authenticate } from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";
import { ApiError } from "../middleware/errorHandler.js";

const router = Router();

router.use(authenticate);

router.post("/single", upload.single("file"), (req: Request, res: Response) => {
  if (!req.file) {
    throw ApiError.badRequest("No file uploaded");
  }
  const fileUrl = \`/uploads/\${req.file.fieldname === "avatar" ? "avatars" : req.file.fieldname === "resume" ? "resumes" : req.file.fieldname === "receipt" ? "receipts" : "documents"}/\${req.file.filename}\`;
  res.status(200).json({
    success: true,
    data: {
      filename: req.file.filename,
      originalName: req.file.originalname,
      size: req.file.size,
      mimetype: req.file.mimetype,
      url: fileUrl,
    },
  });
});

export default router;
`);
