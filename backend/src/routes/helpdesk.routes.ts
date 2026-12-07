import { Router } from "express";
import { HelpdeskController } from "../controllers/HelpdeskController.js";
import { authenticate } from "../middleware/auth.js";

const router = Router();

router.use(authenticate);

router.get("/", HelpdeskController.getTickets);
router.get("/:id", HelpdeskController.getTicketById);
router.post("/", HelpdeskController.createTicket);
router.post("/:id/messages", HelpdeskController.addMessage);
router.patch("/:id/resolve", HelpdeskController.resolveTicket);

export default router;
