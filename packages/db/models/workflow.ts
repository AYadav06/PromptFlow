import mongoose from "mongoose";

const { Schema, model, models } = mongoose;

export interface IWorkflow {
  _id?: string;
  userId: any;
  title: string;
  description?: string;
  nodes: any[];
  edges: any[];
  webhookId?: string;
  status: "active" | "draft" | "archived";
  createdAt?: Date;
  updatedAt?: Date;
}

const WorkflowSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true, default: "Untitled Workflow" },
    description: { type: String, default: "" },
    nodes: { type: Schema.Types.Mixed, default: [] },
    edges: { type: Schema.Types.Mixed, default: [] },
    webhookId: { type: String, unique: true, sparse: true },
    status: { type: String, enum: ["active", "draft", "archived"], default: "active" },
  },
  { timestamps: true }
);

export const Workflow = models.Workflow || model("Workflow", WorkflowSchema);
