import { Request, Response } from "express";

/**
 * AI Controller — handles Gemini API requests for math hints.
 * Currently returns mock responses; real integration in Phase 4.
 */

const MOCK_HINTS: Record<string, string> = {
  default:
    "Try breaking the problem into smaller steps. Identify the values you know and what you need to find.",
  quadratic:
    "Remember: the quadratic formula x = (-b ± √(b²-4ac)) / 2a. Start by identifying a, b, and c from your equation.",
  linear:
    "In y = mx + c, 'm' is the slope (rise/run) and 'c' is where the line crosses the y-axis.",
  pythagorean:
    "The hypotenuse is always the longest side, opposite the right angle. Square the two shorter sides and add them.",
  trigonometry:
    "SOH-CAH-TOA: Sine = Opposite/Hypotenuse, Cosine = Adjacent/Hypotenuse, Tangent = Opposite/Adjacent.",
};

export async function getHint(req: Request, res: Response): Promise<void> {
  try {
    const { formula, context } = req.body;

    if (!formula) {
      res.status(400).json({
        success: false,
        error: "Formula string is required",
      });
      return;
    }

    // In Phase 4, this will call the Gemini API.
    // For now, return a contextual mock hint.
    const formulaLower = formula.toLowerCase();
    let hint = MOCK_HINTS.default;

    for (const [key, value] of Object.entries(MOCK_HINTS)) {
      if (formulaLower.includes(key)) {
        hint = value;
        break;
      }
    }

    res.json({
      success: true,
      hint,
      formula,
      context: context || null,
      source: "mock", // Will change to "gemini" in Phase 4
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: "Failed to generate hint",
    });
  }
}
