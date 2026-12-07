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
router.put("/goals/:id", PerformanceController.updateGoalProgress);
router.get("/reviews", PerformanceController.getReviews);
router.post("/reviews", PerformanceController.submitReview);

export default router;
