import dotenv from "dotenv";
import app from "./app.js";
import { initDatabase } from "./config/db.js";

dotenv.config();

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    await initDatabase();

    app.listen(PORT, () => {
      console.log(`🚀 PromptFlow API Server running on http://localhost:${PORT}`);
      console.log(`⚡ Health Check: http://localhost:${PORT}/api/v1/health`);
    });
  } catch (error) {
    console.error("❌ Failed to start PromptFlow API server:", error);
    process.exit(1);
  }
}

startServer();