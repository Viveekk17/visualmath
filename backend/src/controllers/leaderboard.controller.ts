import { Request, Response } from "express";

/**
 * Leaderboard Controller — returns top users by XP.
 * Uses mock data for now; Phase 4 wires to MongoDB aggregation.
 */

// Mock leaderboard data for Phase 1-3
const MOCK_LEADERBOARD = [
  { username: "MathWizard", xp: 2400, level: 5, completedCount: 10 },
  { username: "AlgebraAce", xp: 1800, level: 4, completedCount: 8 },
  { username: "GeoGenius", xp: 1500, level: 4, completedCount: 7 },
  { username: "TrigMaster", xp: 1200, level: 3, completedCount: 6 },
  { username: "StatsStar", xp: 900, level: 2, completedCount: 5 },
  { username: "NumberNinja", xp: 750, level: 2, completedCount: 4 },
  { username: "CalcKid", xp: 500, level: 2, completedCount: 3 },
  { username: "PiPro", xp: 350, level: 1, completedCount: 2 },
  { username: "Rookie1", xp: 150, level: 1, completedCount: 1 },
  { username: "NewLearner", xp: 80, level: 1, completedCount: 1 },
];

export async function getLeaderboard(
  _req: Request,
  res: Response
): Promise<void> {
  try {
    // In Phase 4, this will aggregate from MongoDB:
    // User.find().sort({ xp: -1 }).limit(10)
    res.json({
      success: true,
      leaderboard: MOCK_LEADERBOARD,
      source: "mock",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: "Failed to fetch leaderboard",
    });
  }
}
