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
