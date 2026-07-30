import mongoose from "mongoose";

export * from "./models/user.js";
export * from "./models/workflow.js";
export * from "./models/executionLog.js";

let isConnected = false;

export async function connectDB(uri?: string) {
  if (isConnected && mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  const mongoUri = uri || process.env.MONGO_URI || "mongodb://localhost:27017/promptflow";

  try {
    const db = await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 3000 });
    isConnected = true;
    console.log(`✅ Database connected to ${db.connection.host || "MongoDB"}`);
    return db.connection;
  } catch (error) {
    console.error("❌ Mongoose connection error:", error);
    throw error;
  }
}