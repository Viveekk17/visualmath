"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Formula,
  FormulaTimestamp,
  CATEGORY_COLORS,
  type FormulaCategory,
} from "@/lib/formulas";

interface ChallengeModalProps {
  formula: Formula;
  isOpen: boolean;
  onComplete: (correct: boolean) => void;
}

export default function ChallengeModal({
  formula,
  isOpen,
  onComplete,
}: ChallengeModalProps) {
  const [answer, setAnswer] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [currentChallengeIndex, setCurrentChallengeIndex] = useState(0);

  const color = CATEGORY_COLORS[formula.category as FormulaCategory];
  const challenge = formula.timestamps[currentChallengeIndex];

  if (!challenge) return null;

  const handleSubmit = () => {
    if (!answer.trim()) return;

    // Simple fuzzy matching: check if key parts of the expected answer are in the user's answer
    const normalizedAnswer = answer.toLowerCase().replace(/\s+/g, "");
    const normalizedExpected = challenge.expectedAnswer
      .toLowerCase()
      .replace(/\s+/g, "");

    // Check for exact match or partial key match
    const correct =
      normalizedAnswer === normalizedExpected ||
      normalizedExpected.includes(normalizedAnswer) ||
      normalizedAnswer.includes(normalizedExpected);

    setIsCorrect(correct);
    setSubmitted(true);

    setTimeout(() => {
      setAnswer("");
      setSubmitted(false);
      setCurrentChallengeIndex((i) => (i + 1) % formula.timestamps.length);
      onComplete(correct);
    }, 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-surface/80 backdrop-blur-md p-4"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="relative w-full max-w-lg overflow-hidden rounded-3xl border bg-surface"
            style={{ borderColor: `${color}30` }}
          >
            {/* Top gradient */}
            <div
              className="h-1 w-full"
              style={{
                background: `linear-gradient(90deg, ${color}, ${color}80, ${color})`,
                boxShadow: `0 0 20px ${color}40`,
              }}
            />

            <div className="p-8">
              {/* Header */}
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-xl text-xl"
                  style={{
                    backgroundColor: `${color}15`,
                    border: `1px solid ${color}25`,
                  }}
                >
                  ⚡
                </div>
                <div>
                  <h3
                    className="text-lg font-bold font-[family-name:var(--font-poppins)]"
                    style={{ color }}
                  >
                    Interactive Challenge
                  </h3>
                  <p className="text-xs text-text-muted">
                    {formula.name} · +{formula.xpReward} XP
                  </p>
                </div>
              </div>

              {/* Question */}
              <div className="mb-6 rounded-xl border border-surface-border bg-surface/80 p-5">
                <p className="text-sm font-medium text-text-primary leading-relaxed">
                  {challenge.challengePrompt}
                </p>
              </div>

              {/* Answer input */}
              {!submitted ? (
                <div className="flex flex-col gap-4">
                  <input
                    type="text"
                    value={answer}
                    onChange={(e) => setAnswer(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                    placeholder="Type your answer..."
                    className="w-full rounded-xl border border-surface-border bg-surface/80 px-4 py-3 text-sm text-text-primary placeholder:text-text-muted outline-none transition-colors focus:border-surface-border"
                    style={{
                      boxShadow: answer ? `0 0 0 1px ${color}30` : "none",
                    }}
                    autoFocus
                  />
                  <div className="flex items-center justify-between">
                    <button
                      onClick={() => onComplete(false)}
                      className="text-xs text-text-muted hover:text-text-secondary transition-colors cursor-pointer"
                    >
                      Skip (no XP) →
                    </button>
                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={handleSubmit}
                      disabled={!answer.trim()}
                      className="rounded-full px-6 py-2.5 text-sm font-semibold text-black transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                      style={{
                        backgroundColor: color,
                        boxShadow: answer.trim()
                          ? `0 0 20px ${color}40`
                          : "none",
                      }}
                    >
                      Submit Answer
                    </motion.button>
                  </div>
                </div>
              ) : (
                /* Result */
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`rounded-xl border p-5 text-center ${
                    isCorrect
                      ? "border-green-500/30 bg-green-500/10"
                      : "border-red-500/30 bg-red-500/10"
                  }`}
                >
                  <span className="text-3xl mb-2 block">
                    {isCorrect ? "🎉" : "💡"}
                  </span>
                  <p
                    className={`text-lg font-bold ${
                      isCorrect ? "text-green-400" : "text-red-400"
                    }`}
                  >
                    {isCorrect ? "Correct!" : "Not quite!"}
                  </p>
                  <p className="mt-1 text-xs text-text-muted">
                    {isCorrect
                      ? `+${formula.xpReward} XP earned!`
                      : `Answer: ${challenge.expectedAnswer}`}
                  </p>
                </motion.div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
