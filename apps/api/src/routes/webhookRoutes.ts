import { Router } from "express";
import { triggerWebhook } from "../controllers/workflowController.js";

const router: Router = Router();

// Endpoint for external webhooks: POST /api/v1/webhooks/:webhookId
router.post("/:webhookId", triggerWebhook);

export default router;
