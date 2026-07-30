import mongoose from "mongoose";

const { Schema, model, models } = mongoose;

export interface INodeExecutionLog {
  nodeId: string;
  nodeTitle?: string;
  nodeType: string;
  status: "success" | "failed" | "skipped";
  input?: any;
  output?: any;
  error?: string;
  durationMs?: number;
  executedAt?: Date;
}

export interface IExecutionLog {
  _id?: string;
  workflowId: string;
  triggerType: "manual" | "webhook";
  status: "success" | "failed" | "running";
  inputPayload?: any;
  nodeExecutions: INodeExecutionLog[];
  error?: string;
  startedAt: Date;
  completedAt?: Date;
}

const NodeExecutionSchema = new Schema({
  nodeId: { type: String, required: true },
  nodeTitle: { type: String },
  nodeType: { type: String, required: true },
  status: { type: String, enum: ["success", "failed", "skipped"], required: true },
  input: { type: Schema.Types.Mixed },
  output: { type: Schema.Types.Mixed },
  error: { type: String },
  durationMs: { type: Number, default: 0 },
  executedAt: { type: Date, default: Date.now },
});

const ExecutionLogSchema = new Schema(
  {
    workflowId: { type: Schema.Types.ObjectId, ref: "Workflow", required: true },
    triggerType: { type: String, enum: ["manual", "webhook"], required: true },
    status: { type: String, enum: ["success", "failed", "running"], default: "running" },
    inputPayload: { type: Schema.Types.Mixed, default: {} },
    nodeExecutions: [NodeExecutionSchema],
    error: { type: String },
    startedAt: { type: Date, default: Date.now },
    completedAt: { type: Date },
  },
  { timestamps: true }
);

export const ExecutionLog = models.ExecutionLog || model("ExecutionLog", ExecutionLogSchema);
