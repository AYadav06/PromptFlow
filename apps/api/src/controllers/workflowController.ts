import { Request, Response } from "express";
import { Workflow, ExecutionLog } from "@repo/db";
import { executeWorkflow as runEngine } from "../services/executionEngine.js";
import { randomUUID } from "crypto";
import { AuthRequest } from "../middleware/authMiddleware.js";

// In-memory fallback store when DB is unpopulated or disconnected
const memoryWorkflows = new Map<string, any>();
const memoryLogs = new Map<string, any[]>();

export async function createWorkflow(req: AuthRequest, res: Response): Promise<void> {
  try {
    const { title, description, nodes, edges, status } = req.body;

    const hasWebhookTrigger = Array.isArray(nodes) && nodes.some(
      (n: any) => n.type === "trigger" && n.data?.triggerType === "webhook"
    );

    const webhookId = hasWebhookTrigger ? `wh_${randomUUID().replace(/-/g, "").substring(0, 16)}` : undefined;

    let workflow: any;
    try {
      workflow = await Workflow.create({
        userId: req.user._id,
        title: title || "Untitled Workflow",
        description: description || "",
        nodes: nodes || [],
        edges: edges || [],
        webhookId,
        status: status || "active",
      });
    } catch (e) {
      // Fallback
      const _id = `wf_${randomUUID()}`;
      workflow = {
        _id,
        userId: req.user._id,
        title: title || "Untitled Workflow",
        description: description || "",
        nodes: nodes || [],
        edges: edges || [],
        webhookId,
        status: status || "active",
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      memoryWorkflows.set(_id, workflow);
    }

    res.status(201).json({ success: true, workflow });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
}

export async function getWorkflows(req: AuthRequest, res: Response): Promise<void> {
  try {
    let workflows: any[] = [];
    try {
      workflows = await Workflow.find({ userId: req.user._id }).sort({ updatedAt: -1 });
    } catch (e) {
      workflows = Array.from(memoryWorkflows.values()).filter(w => String(w.userId) === String(req.user._id));
    }
    res.json({ success: true, workflows });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
}

export async function getWorkflowById(req: AuthRequest, res: Response): Promise<void> {
  try {
    const id = req.params.id as string;
    let workflow: any = null;

    try {
      workflow = await Workflow.findOne({ _id: id, userId: req.user._id });
    } catch (e) {
      const wf = memoryWorkflows.get(id);
      if (wf && String(wf.userId) === String(req.user._id)) workflow = wf;
    }

    if (!workflow) {
      res.status(404).json({ success: false, message: "Workflow not found" });
      return;
    }

    res.json({ success: true, workflow });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
}

export async function updateWorkflow(req: AuthRequest, res: Response): Promise<void> {
  try {
    const id = req.params.id as string;
    const { title, description, nodes, edges, status } = req.body;

    const hasWebhookTrigger = Array.isArray(nodes) && nodes.some(
      (n: any) => n.type === "trigger" && n.data?.triggerType === "webhook"
    );

    let workflow: any = null;

    try {
      workflow = await Workflow.findOne({ _id: id, userId: req.user._id });
      if (workflow) {
        if (hasWebhookTrigger && !workflow.webhookId) {
          workflow.webhookId = `wh_${randomUUID().replace(/-/g, "").substring(0, 16)}`;
        }
        if (title !== undefined) workflow.title = title;
        if (description !== undefined) workflow.description = description;
        if (nodes !== undefined) workflow.nodes = nodes;
        if (edges !== undefined) workflow.edges = edges;
        if (status !== undefined) workflow.status = status;
        await workflow.save();
      }
    } catch (e) {
      workflow = memoryWorkflows.get(id);
      if (workflow && String(workflow.userId) === String(req.user._id)) {
        if (hasWebhookTrigger && !workflow.webhookId) {
          workflow.webhookId = `wh_${randomUUID().replace(/-/g, "").substring(0, 16)}`;
        }
        if (title !== undefined) workflow.title = title;
        if (description !== undefined) workflow.description = description;
        if (nodes !== undefined) workflow.nodes = nodes;
        if (edges !== undefined) workflow.edges = edges;
        if (status !== undefined) workflow.status = status;
        workflow.updatedAt = new Date();
        memoryWorkflows.set(id, workflow);
      } else {
        workflow = null;
      }
    }

    if (!workflow) {
      res.status(404).json({ success: false, message: "Workflow not found" });
      return;
    }

    res.json({ success: true, workflow });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
}

export async function deleteWorkflow(req: AuthRequest, res: Response): Promise<void> {
  try {
    const id = req.params.id as string;

    try {
      await Workflow.findOneAndDelete({ _id: id, userId: req.user._id });
    } catch (e) {
      const wf = memoryWorkflows.get(id);
      if (wf && String(wf.userId) === String(req.user._id)) {
        memoryWorkflows.delete(id);
      }
    }

    res.json({ success: true, message: "Workflow deleted successfully" });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
}

export async function executeWorkflow(req: AuthRequest, res: Response): Promise<void> {
  try {
    const id = req.params.id as string | undefined;
    const { nodes, edges, payload } = req.body;

    let targetNodes = nodes;
    let targetEdges = edges;
    let workflowId = id || `temp-${randomUUID()}`;

    if (id && (!nodes || nodes.length === 0)) {
      let wf: any = null;
      try {
        wf = await Workflow.findOne({ _id: id, userId: req.user._id });
      } catch (e) {
        wf = memoryWorkflows.get(id);
        if (wf && String(wf.userId) !== String(req.user._id)) wf = null;
      }
      if (wf) {
        targetNodes = wf.nodes;
        targetEdges = wf.edges;
        workflowId = wf._id;
      }
    }

    if (!targetNodes || targetNodes.length === 0) {
      res.status(400).json({ success: false, message: "No workflow nodes provided for execution." });
      return;
    }

    const logRecord = await runEngine({
      workflowId: String(workflowId),
      nodes: targetNodes,
      edges: targetEdges || [],
      triggerType: "manual",
      inputPayload: payload || {},
    });

    if (!memoryLogs.has(String(workflowId))) {
      memoryLogs.set(String(workflowId), []);
    }
    memoryLogs.get(String(workflowId))!.unshift(logRecord);

    res.json({ success: true, execution: logRecord });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
}

export async function triggerWebhook(req: Request, res: Response): Promise<void> {
  try {
    const webhookId = req.params.webhookId as string;
    const payload = req.body || {};

    let workflow: any = null;
    try {
      workflow = await Workflow.findOne({ webhookId });
    } catch (e) {
      workflow = Array.from(memoryWorkflows.values()).find((w) => w.webhookId === webhookId);
    }

    if (!workflow) {
      res.status(404).json({ success: false, message: `No active workflow found for webhookId: ${webhookId}` });
      return;
    }

    const logRecord = await runEngine({
      workflowId: String(workflow._id),
      nodes: workflow.nodes,
      edges: workflow.edges,
      triggerType: "webhook",
      inputPayload: payload,
    });

    if (!memoryLogs.has(String(workflow._id))) {
      memoryLogs.set(String(workflow._id), []);
    }
    memoryLogs.get(String(workflow._id))!.unshift(logRecord);

    res.json({
      success: true,
      message: "Webhook triggered workflow execution successfully",
      execution: logRecord,
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
}

export async function getExecutionLogs(req: AuthRequest, res: Response): Promise<void> {
  try {
    const id = req.params.id as string;

    let logs: any[] = [];
    try {
      logs = await ExecutionLog.find({ workflowId: id }).sort({ createdAt: -1 }).limit(50);
    } catch (e) {
      logs = memoryLogs.get(id) || [];
    }

    res.json({ success: true, logs });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
}
