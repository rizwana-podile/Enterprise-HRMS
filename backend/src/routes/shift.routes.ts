import { Router } from "express";
import { ShiftController } from "../controllers/ShiftController.js";
import { authenticate } from "../middleware/auth.js";
import { authorizeRoles } from "../middleware/rbac.js";
import { UserRole } from "../config/index.js";

const router = Router();

router.use(authenticate);

router.get("/", ShiftController.getShifts);
router.post("/", authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.HR_ADMIN), ShiftController.createShift);
router.get("/assignments", ShiftController.getAssignments);
router.post("/assignments", authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.HR_ADMIN, UserRole.DEPARTMENT_MANAGER), ShiftController.assignShift);
router.post("/swaps", ShiftController.requestSwap);
router.get("/swaps", ShiftController.getSwapRequests);
router.post("/swaps/:id/approve", (req, res, next) => {
  req.body.status = "APPROVED";
  return ShiftController.reviewSwap(req, res, next);
});
router.post("/swaps/:id/reject", (req, res, next) => {
  req.body.status = "REJECTED";
  return ShiftController.reviewSwap(req, res, next);
});
router.patch("/swaps/:id", authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.HR_ADMIN, UserRole.DEPARTMENT_MANAGER), ShiftController.reviewSwap);

export default router;
