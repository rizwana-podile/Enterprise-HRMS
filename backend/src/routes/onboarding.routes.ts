import { Router } from "express";
import { OnboardingController } from "../controllers/OnboardingController.js";
import { authenticate } from "../middleware/auth.js";
import { authorizeRoles } from "../middleware/rbac.js";
import { UserRole } from "../config/index.js";

const router = Router();

router.use(authenticate);

router.get("/", OnboardingController.getByOrg);
router.get("/my", OnboardingController.getByEmployeeId);
router.get("/employee/:employeeId", OnboardingController.getByEmployeeId);
router.post("/initiate", OnboardingController.initiate);
router.post("/", authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.HR_ADMIN, UserRole.HR_MANAGER), OnboardingController.create);
router.patch("/:onboardingId/items/:itemId", OnboardingController.toggleChecklistItem);
router.patch("/:onboardingId/tasks/:taskId", OnboardingController.toggleChecklistItem);

export default router;
