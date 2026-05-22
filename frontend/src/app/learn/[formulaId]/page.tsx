"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/shared/Navbar";
import VideoPlayer from "@/components/learn/VideoPlayer";
import MathWidget from "@/components/learn/MathWidget";
import ChallengeModal from "@/components/learn/ChallengeModal";
import HintPanel from "@/components/learn/HintPanel";
import GlowButton from "@/components/shared/GlowButton";
import { useSyncedPlayer } from "@/hooks/useSyncedPlayer";
import {
  getFormulaById,
  CATEGORY_COLORS,
  type FormulaCategory,
} from "@/lib/formulas";
import { useAppStore } from "@/store/appStore";

export default function LearnPage() {
  const params = useParams();
  const formulaId = params.formulaId as string;
  const formula = getFormulaById(formulaId);
  const [mounted, setMounted] = useState(false);

  const user = useAppStore((s) => s.user);
  const progress = useAppStore((s) => s.progress);

  const {
    videoRef,
    videoSync,
    play,
    pause,
    togglePlay,
    seek,
    onChallengeComplete,
  } = useSyncedPlayer(formula || null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Re-typeset MathJax on mount
  useEffect(() => {
    if (mounted && typeof window !== "undefined" && (window as any).MathJax) {
      setTimeout(() => {
        (window as any).MathJax.typesetPromise?.();
      }, 500);
    }
  }, [mounted, formulaId]);

  if (!formula) {
    return (
      <div className="flex flex-col min-h-screen ">
        <Navbar />
        <main className="flex-1 flex items-center justify-center pt-16">
          <div className="text-center">
            <span className="text-6xl mb-4 block">🔍</span>
            <h1 className="text-2xl font-bold text-text-primary mb-2">
              Formula Not Found
            </h1>
            <p className="text-text-secondary mb-6">
              The formula &quot;{formulaId}&quot; doesn&apos;t exist in our sandbox.
            </p>
            <GlowButton href="/sandbox" variant="cyan">
              ← Back to Sandbox
            </GlowButton>
          </div>
        </main>
      </div>
    );
  }

  const color = CATEGORY_COLORS[formula.category as FormulaCategory];
  const formulaProgress = progress[formula.id];

  return (
    <div className="flex flex-col min-h-screen ">
      <Navbar />

      <main className="flex-1 pt-20 pb-12 px-4 sm:px-6">
        <div className="mx-auto max-w-7xl">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
          >
            <div className="flex items-center gap-4">
              <GlowButton href="/sandbox" variant="purple" size="sm">
                ← Back
              </GlowButton>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-2xl">{formula.icon}</span>
                  <h1
                    className="text-2xl font-bold font-[family-name:var(--font-poppins)]"
                    style={{ color }}
                  >
                    {formula.name}
                  </h1>
                </div>
                <p className="text-sm text-text-muted">
                  {formula.category} · Difficulty{" "}
                  {"⭐".repeat(formula.difficulty)} · +{formula.xpReward} XP
                </p>
              </div>
            </div>

            {/* Quick stats */}
            {mounted && (
              <div className="flex items-center gap-4 text-sm">
                <div className="rounded-lg border border-surface-border bg-surface/50 px-4 py-2">
                  <span className="text-text-muted">XP: </span>
                  <span className="font-bold text-accent-teal">
                    {user.xp.toLocaleString()}
                  </span>
                </div>
                {formulaProgress?.completedAt && (
                  <div className="rounded-lg border border-green-500/20 bg-green-500/10 px-4 py-2">
                    <span className="text-green-400 font-medium text-xs">
                      ✅ Completed
                    </span>
                  </div>
                )}
              </div>
            )}
          </motion.div>

          {/* Split-screen layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left Column: Video Player */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex flex-col gap-4"
            >
              <VideoPlayer
                formula={formula}
                videoRef={videoRef}
                isPlaying={videoSync.isPlaying}
                currentTime={videoSync.currentTime}
                challengeActive={videoSync.challengeActive}
                onTogglePlay={togglePlay}
                onSeek={seek}
              />

              {/* Hint Panel below video */}
              <HintPanel formula={formula} />
            </motion.div>

            {/* Right Column: Math Widget */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <MathWidget formula={formula} />
            </motion.div>
          </div>
        </div>
      </main>

      {/* Challenge Modal */}
      <ChallengeModal
        formula={formula}
        isOpen={videoSync.challengeActive}
        onComplete={onChallengeComplete}
      />
    </div>
  );
}
