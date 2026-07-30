import express, { Express } from "express";
import cors from "cors";
import workflowRoutes from "./routes/workflowRoutes.js";
import webhookRoutes from "./routes/webhookRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { protect } from "./middleware/authMiddleware.js";

const app: Express = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health Check
app.get("/api/v1/health", (_req, res) => {
  res.json({
    status: "ok",
    service: "PromptFlow API Engine",
    timestamp: new Date().toISOString(),
  });
});

// API Routes
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/workflows", protect, workflowRoutes);
app.use("/api/v1/webhooks", webhookRoutes);

// Error handling middleware
app.use(errorHandler);

export default app;
