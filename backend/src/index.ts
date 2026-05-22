import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import { connectDB } from "./config/db";
import { errorHandler } from "./middleware/errorHandler";

// Route imports
import aiRoutes from "./routes/ai.routes";
import userRoutes from "./routes/user.routes";
import leaderboardRoutes from "./routes/leaderboard.routes";

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || "http://localhost:3000";

// ─── Middleware ──────────────────────────────────────────

app.use(
  cors({
    origin: CLIENT_ORIGIN,
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ─── Health Check ───────────────────────────────────────

app.get("/api/health", (_req, res) => {
  res.json({
    status: "healthy",
    service: "VisualMath API",
    version: "1.0.0",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

// ─── API Routes ─────────────────────────────────────────

app.use("/api/ai", aiRoutes);
app.use("/api/users", userRoutes);
app.use("/api/leaderboard", leaderboardRoutes);

// ─── 404 Handler ────────────────────────────────────────

app.use((_req, res) => {
  res.status(404).json({
    success: false,
    error: "Route not found",
  });
});

// ─── Global Error Handler ───────────────────────────────

app.use(errorHandler);

// ─── Start Server ───────────────────────────────────────

async function start() {
  // Attempt MongoDB connection (graceful fallback)
  await connectDB();

  app.listen(PORT, () => {
    console.log(`
╔══════════════════════════════════════════════╗
║                                              ║
║   🧮  VisualMath API Server                  ║
║                                              ║
║   🌐  http://localhost:${PORT}                 ║
║   📡  Health: /api/health                    ║
║   🤖  AI Hints: POST /api/ai/hint           ║
║   👤  Users: /api/users                      ║
║   🏆  Leaderboard: /api/leaderboard          ║
║                                              ║
╚══════════════════════════════════════════════╝
    `);
  });
}

start().catch(console.error);
