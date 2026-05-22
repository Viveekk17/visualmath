import { Router } from "express";
import { getLeaderboard } from "../controllers/leaderboard.controller";

const router = Router();

/**
 * GET /api/leaderboard
 * Returns top 10 users sorted by XP.
 */
router.get("/", getLeaderboard);

export default router;
