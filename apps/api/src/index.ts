import express from "express"
import dotenv from "dotenv";
import mongoose from "mongoose";
dotenv.config();


const app=express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI!;

async function startServer() {
  try {
    console.log("✅ MongoDB Connected");

    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("❌ Failed to connect to MongoDB:", error);
    process.exit(1);
  }
}

startServer();