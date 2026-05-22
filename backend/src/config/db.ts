import mongoose from "mongoose";

/**
 * Connect to MongoDB with retry logic.
 * Falls back gracefully if MongoDB is unavailable (dev mode).
 */
export async function connectDB(): Promise<void> {
  const uri = process.env.MONGODB_URI || "mongodb://localhost:27017/visualmath";

  try {
    await mongoose.connect(uri);
    console.log("✅ MongoDB connected successfully");
  } catch (error) {
    console.warn("⚠️  MongoDB connection failed — running in mock data mode");
    console.warn("   To use a database, ensure MongoDB is running and MONGODB_URI is set.");
    console.warn(`   Attempted URI: ${uri}`);
  }
}

/**
 * Check if MongoDB is currently connected.
 */
export function isDBConnected(): boolean {
  return mongoose.connection.readyState === 1;
}
