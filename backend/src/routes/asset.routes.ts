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
