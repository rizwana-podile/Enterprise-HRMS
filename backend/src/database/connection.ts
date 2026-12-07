import mongoose from "mongoose";
import { Config } from "../config/index.js";

export async function connectDatabase(): Promise<typeof mongoose> {
  try {
    mongoose.set("strictQuery", true);
    const conn = await mongoose.connect(Config.mongoUri, {
      serverSelectionTimeoutMS: 5000,
      autoIndex: true,
    });
    console.log(`[Database] Successfully connected to MongoDB at ${Config.mongoUri}`);
    return conn;
  } catch (error) {
    console.error("[Database] Error connecting to MongoDB:", error);
    throw error;
  }
}

export async function disconnectDatabase(): Promise<void> {
  try {
    await mongoose.disconnect();
    console.log("[Database] Disconnected from MongoDB");
  } catch (error) {
    console.error("[Database] Error disconnecting from MongoDB:", error);
  }
}
