import { connectDB } from "@repo/db";

export async function initDatabase() {
  const mongoUri = process.env.MONGO_URI || "mongodb://localhost:27017/promptflow";
  try {
    await connectDB(mongoUri);
  } catch (err) {
    console.warn("Failed to connect to MongoDB, running with mock DB fallback or local connection:", err);
  }
}
