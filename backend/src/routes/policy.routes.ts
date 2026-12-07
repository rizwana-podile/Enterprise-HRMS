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
