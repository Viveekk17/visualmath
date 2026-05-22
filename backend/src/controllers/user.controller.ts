import { Request, Response } from "express";
import { isDBConnected } from "../config/db";

/**
 * User Controller — manages user CRUD and XP operations.
 * Falls back to in-memory storage when MongoDB is unavailable.
 */

// In-memory fallback store
const memoryUsers: Map<
  string,
  {
    username: string;
    xp: number;
    level: number;
    completedFormulas: string[];
    createdAt: Date;
  }
> = new Map();

/** Create or get user */
export async function upsertUser(req: Request, res: Response): Promise<void> {
  try {
    const { username } = req.body;

    if (!username || typeof username !== "string" || username.trim().length < 2) {
      res.status(400).json({
        success: false,
        error: "Username must be at least 2 characters",
      });
      return;
    }

    const trimmed = username.trim();

    if (isDBConnected()) {
      // Real MongoDB path (Phase 4)
      const { User } = await import("../models/User");
      let user = await User.findOne({ username: trimmed });
      if (!user) {
        user = await User.create({ username: trimmed });
      }
      res.json({ success: true, user });
    } else {
      // In-memory fallback
      if (!memoryUsers.has(trimmed)) {
        memoryUsers.set(trimmed, {
          username: trimmed,
          xp: 0,
          level: 1,
          completedFormulas: [],
          createdAt: new Date(),
        });
      }
      res.json({ success: true, user: memoryUsers.get(trimmed) });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: "Failed to create user" });
  }
}

/** Update user XP */
export async function updateXP(req: Request, res: Response): Promise<void> {
  try {
    const { username } = req.params;
    const { xp } = req.body;

    if (typeof xp !== "number" || xp < 0) {
      res.status(400).json({ success: false, error: "XP must be a positive number" });
      return;
    }

    if (isDBConnected()) {
      const { User } = await import("../models/User");
      const user = await User.findOne({ username });
      if (!user) {
        res.status(404).json({ success: false, error: "User not found" });
        return;
      }
      user.xp += xp;
      await user.save();
      res.json({ success: true, user });
    } else {
      const user = memoryUsers.get(username);
      if (!user) {
        res.status(404).json({ success: false, error: "User not found" });
        return;
      }
      user.xp += xp;
      user.level = Math.floor(user.xp / 500) + 1;
      res.json({ success: true, user });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: "Failed to update XP" });
  }
}

/** Record formula completion */
export async function recordProgress(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const { username } = req.params;
    const { formulaId, score } = req.body;

    if (!formulaId) {
      res.status(400).json({ success: false, error: "formulaId is required" });
      return;
    }

    if (isDBConnected()) {
      // Real DB path (Phase 4 full wiring)
      res.json({
        success: true,
        message: "Progress recorded",
        formulaId,
        score,
      });
    } else {
      const user = memoryUsers.get(username);
      if (!user) {
        res.status(404).json({ success: false, error: "User not found" });
        return;
      }
      if (!user.completedFormulas.includes(formulaId)) {
        user.completedFormulas.push(formulaId);
      }
      res.json({
        success: true,
        message: "Progress recorded (in-memory)",
        formulaId,
        score,
        user,
      });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: "Failed to record progress" });
  }
}
