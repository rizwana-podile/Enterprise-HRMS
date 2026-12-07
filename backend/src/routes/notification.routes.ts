import { Router } from "express";
import { NotificationController } from "../controllers/NotificationController.js";
import { authenticate } from "../middleware/auth.js";

const router = Router();

router.use(authenticate);

router.get("/", NotificationController.getNotifications);
router.patch("/:id/read", NotificationController.markAsRead);
router.post("/read-all", NotificationController.markAllAsRead);

export default router;
