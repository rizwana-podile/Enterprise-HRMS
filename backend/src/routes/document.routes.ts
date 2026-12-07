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
