import { Router } from "express";
import { TrainingController } from "../controllers/TrainingController.js";
import { authenticate } from "../middleware/auth.js";
import { authorizeRoles } from "../middleware/rbac.js";
import { UserRole } from "../config/index.js";

const router = Router();

router.use(authenticate);

router.get("/courses", TrainingController.getCourses);
router.post("/courses", authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.HR_ADMIN, UserRole.HR_MANAGER), TrainingController.createCourse);
router.get("/enrollments", TrainingController.getEmployeeEnrollments);
router.post("/enrollments", TrainingController.enrollEmployee);
router.post("/courses/:courseId/enroll", TrainingController.enrollEmployee);
router.get("/my-enrollments", TrainingController.getEmployeeEnrollments);
router.get("/enrollments/:employeeId", TrainingController.getEmployeeEnrollments);
router.patch("/enrollments/:id", TrainingController.updateEnrollment);

export default router;
