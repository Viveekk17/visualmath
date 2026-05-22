"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Formula, CATEGORY_COLORS, type FormulaCategory } from "@/lib/formulas";

interface HintPanelProps {
  formula: Formula;
}

const MOCK_HINTS: Record<string, string[]> = {
  "quadratic-formula": [
    "Start by identifying a, b, and c from your equation ax² + bx + c = 0.",
    "Calculate the discriminant: Δ = b² - 4ac. This tells you the nature of roots.",
    "If Δ > 0: two real roots. If Δ = 0: one repeated root. If Δ < 0: no real roots.",
    "Plug into x = (-b ± √Δ) / 2a to find the solutions.",
  ],
  "linear-equation": [
    "In y = mx + c, the coefficient 'm' is the slope (gradient).",
    "The constant 'c' is the y-intercept — where the line crosses the y-axis.",
    "To find slope between two points: m = (y₂ - y₁) / (x₂ - x₁).",
  ],
  "pythagorean-theorem": [
    "Only works for RIGHT-angled triangles!",
    "The hypotenuse (c) is always the longest side, opposite the 90° angle.",
    "Rearrange to find any side: a = √(c² - b²) or b = √(c² - a²).",
  ],
  "area-of-circle": [
    "Remember: π ≈ 3.14159.",
    "The radius is half the diameter: r = d/2.",
    "Area grows with the SQUARE of the radius — double r = 4× the area!",
  ],
  default: [
    "Break the problem into smaller steps.",
    "Identify all known values first.",
    "Substitute known values into the formula.",
    "Check your answer by plugging it back in.",
  ],
};

export default function HintPanel({ formula }: HintPanelProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [revealedHints, setRevealedHints] = useState(0);
  const [equation, setEquation] = useState("");

  const color = CATEGORY_COLORS[formula.category as FormulaCategory];
  const hints = MOCK_HINTS[formula.id] || MOCK_HINTS.default;

  const revealNextHint = () => {
    if (revealedHints < hints.length) {
      setRevealedHints((prev) => prev + 1);
    }
  };

  return (
    <div className="rounded-2xl border border-surface-border bg-surface/50 overflow-hidden">
      {/* Toggle header */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex w-full items-center justify-between px-5 py-4 text-left transition-colors hover:bg-white/[0.02] cursor-pointer"
      >
        <div className="flex items-center gap-3">
          <span className="text-lg">🤖</span>
          <span className="text-sm font-semibold text-text-primary">
            AI Hint Assistant
          </span>
          {revealedHints > 0 && (
            <span
              className="rounded-full px-2 py-0.5 text-[10px] font-bold"
              style={{
                backgroundColor: `${color}15`,
                color: color,
              }}
            >
              {revealedHints}/{hints.length}
            </span>
          )}
        </div>
        <motion.span
          animate={{ rotate: isExpanded ? 180 : 0 }}
          className="text-text-muted text-sm"
        >
          ▼
        </motion.span>
      </button>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="border-t border-surface-border px-5 py-4">
              {/* Equation input */}
              <div className="mb-4">
                <label className="text-xs text-text-muted mb-1.5 block">
                  Type an equation for help:
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={equation}
                    onChange={(e) => setEquation(e.target.value)}
                    placeholder="e.g., x² + 5x + 6 = 0"
                    className="flex-1 rounded-lg border border-surface-border bg-surface/80 px-3 py-2 text-sm text-text-primary placeholder:text-text-muted outline-none focus:border-surface-border transition-colors"
                  />
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="rounded-lg px-3 py-2 text-xs font-semibold cursor-pointer"
                    style={{
                      backgroundColor: `${color}15`,
                      color: color,
                      border: `1px solid ${color}25`,
                    }}
                  >
                    Ask AI
                  </motion.button>
                </div>
              </div>

              {/* Revealed hints */}
              <div className="flex flex-col gap-2 mb-4">
                <AnimatePresence>
                  {hints.slice(0, revealedHints).map((hint, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.1 }}
                      className="flex gap-2 rounded-lg border border-surface-border bg-surface/80 px-4 py-3"
                    >
                      <span
                        className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full text-[10px] font-bold"
                        style={{
                          backgroundColor: `${color}20`,
                          color: color,
                        }}
                      >
                        {i + 1}
                      </span>
                      <p className="text-sm text-text-secondary leading-relaxed">
                        {hint}
                      </p>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* Reveal button */}
              {revealedHints < hints.length ? (
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={revealNextHint}
                  className="w-full rounded-lg border py-2.5 text-sm font-medium transition-colors cursor-pointer"
                  style={{
                    borderColor: `${color}25`,
                    color: color,
                    backgroundColor: `${color}08`,
                  }}
                >
                  💡 Reveal Hint {revealedHints + 1} of {hints.length}
                </motion.button>
              ) : (
                <p className="text-center text-xs text-text-muted py-2">
                  ✅ All hints revealed! You&apos;ve got this!
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
