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
