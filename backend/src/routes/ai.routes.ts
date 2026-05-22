import { Router } from "express";
import { getHint } from "../controllers/ai.controller";

const router = Router();

/**
 * POST /api/ai/hint
 * Body: { formula: string, context?: string }
 * Returns: { success: boolean, hint: string, source: "mock" | "gemini" }
 */
router.post("/hint", getHint);

export default router;
