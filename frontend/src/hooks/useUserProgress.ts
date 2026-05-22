"use client";

import { useCallback } from "react";
import { useAppStore } from "@/store/appStore";
import { type Formula } from "@/lib/formulas";

/**
 * Hook for managing user progress across formulas.
 * Provides helpers for checking completion, awarding XP, etc.
 */
export function useUserProgress() {
  const user = useAppStore((s) => s.user);
  const progress = useAppStore((s) => s.progress);
  const addXP = useAppStore((s) => s.addXP);
  const completeFormula = useAppStore((s) => s.completeFormula);
  const updateProgress = useAppStore((s) => s.updateProgress);

  const isCompleted = useCallback(
    (formulaId: string) => user.completedFormulas.includes(formulaId),
    [user.completedFormulas]
  );

  const getAttempts = useCallback(
    (formulaId: string) => progress[formulaId]?.attempts || 0,
    [progress]
  );

  const getBestScore = useCallback(
    (formulaId: string) => progress[formulaId]?.bestScore || 0,
    [progress]
  );

  const handleFormulaComplete = useCallback(
    (formula: Formula, score: number) => {
      const isFirstCompletion = !user.completedFormulas.includes(formula.id);

      // Award XP (bonus for first completion)
      const xpEarned = isFirstCompletion
        ? formula.xpReward
        : Math.floor(formula.xpReward * 0.25); // 25% for repeat

      addXP(xpEarned);

      if (isFirstCompletion) {
        completeFormula(formula.id);
      }

      const prevBest = progress[formula.id]?.bestScore || 0;
      updateProgress(formula.id, {
        attempts: (progress[formula.id]?.attempts || 0) + 1,
        bestScore: Math.max(prevBest, score),
        completedAt: new Date().toISOString(),
      });

      return { xpEarned, isFirstCompletion };
    },
    [user.completedFormulas, progress, addXP, completeFormula, updateProgress]
  );

  return {
    user,
    progress,
    isCompleted,
    getAttempts,
    getBestScore,
    handleFormulaComplete,
    totalXP: user.xp,
    level: user.level,
    completedCount: user.completedFormulas.length,
  };
}
