import { Router } from "express";
import {
  upsertUser,
  updateXP,
  recordProgress,
} from "../controllers/user.controller";

const router = Router();

/**
 * POST /api/users
 * Body: { username: string }
 * Creates or returns an existing user.
 */
router.post("/", upsertUser);

/**
 * PATCH /api/users/:username/xp
 * Body: { xp: number }
 * Adds XP to the user.
 */
router.patch("/:username/xp", updateXP);

/**
 * POST /api/users/:username/progress
 * Body: { formulaId: string, score: number }
 * Records formula completion progress.
 */
router.post("/:username/progress", recordProgress);

export default router;
