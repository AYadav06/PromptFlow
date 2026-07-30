import { Router } from "express";
import {
  createWorkflow,
  getWorkflows,
  getWorkflowById,
  updateWorkflow,
  deleteWorkflow,
  executeWorkflow,
  getExecutionLogs,
} from "../controllers/workflowController.js";

const router: Router = Router();

router.post("/", createWorkflow);
router.get("/", getWorkflows);
router.get("/:id", getWorkflowById);
router.put("/:id", updateWorkflow);
router.delete("/:id", deleteWorkflow);

router.post("/execute", executeWorkflow);
router.post("/:id/execute", executeWorkflow);
router.get("/:id/logs", getExecutionLogs);

export default router;
