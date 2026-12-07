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
