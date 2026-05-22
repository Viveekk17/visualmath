"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { formulas, CATEGORY_COLORS, type FormulaCategory } from "@/lib/formulas";
import { useAppStore } from "@/store/appStore";
import { CheckCircle } from "lucide-react";

export default function ProgressTracker() {
  const { completedFormulas } = useAppStore((s) => s.user);
  const progress = useAppStore((s) => s.progress);

  const completedCount = completedFormulas.length;
  const totalCount = formulas.length;
  const percent = Math.round((completedCount / totalCount) * 100);

  return (
    <div className="rounded-2xl border border-surface-border bg-surface/50 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold font-[family-name:var(--font-poppins)] text-text-primary">
          📚 Formula Progress
        </h3>
        <span className="text-sm font-mono text-text-muted">
          {completedCount}/{totalCount}
        </span>
      </div>

      {/* Overall progress bar */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-text-muted">Overall Completion</span>
          <span className="text-xs font-bold text-accent-teal">{percent}%</span>
        </div>
        <div className="h-2 w-full rounded-full bg-surface-border overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${percent}%` }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
            className="h-full rounded-full"
            style={{
              background: "linear-gradient(90deg, #00F0FF, #A855F7, #EC4899)",
              boxShadow: "0 0 12px rgba(0,240,255,0.3)",
            }}
          />
        </div>
      </div>

      {/* Formula grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {formulas.map((formula, index) => {
          const isCompleted = completedFormulas.includes(formula.id);
          const color = CATEGORY_COLORS[formula.category as FormulaCategory];
          const formulaProgress = progress[formula.id];

          return (
            <motion.div
              key={formula.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <Link href={`/learn/${formula.id}`}>
                <div
                  className={`group flex items-center gap-3 rounded-xl border p-3 transition-all duration-200 cursor-pointer ${
                    isCompleted
                      ? "border-green-500/20 bg-green-500/5 hover:bg-green-500/10"
                      : "border-surface-border bg-surface/80 hover:bg-white/[0.03] hover:border-surface-border"
                  }`}
                >
                  {/* Status icon */}
                  <div
                    className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg text-sm"
                    style={{
                      backgroundColor: isCompleted
                        ? "rgba(34,197,94,0.15)"
                        : `${color}10`,
                      border: `1px solid ${
                        isCompleted ? "rgba(34,197,94,0.25)" : `${color}20`
                      }`,
                    }}
                  >
                    {isCompleted ? <CheckCircle size={18} className="text-green-500" /> : formula.icon}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-text-primary truncate">
                      {formula.name}
                    </p>
                    <p className="text-[10px] text-text-muted">
                      {formula.category} ·{" "}
                      {isCompleted ? (
                        <span className="text-green-400">Completed</span>
                      ) : formulaProgress?.attempts ? (
                        <span style={{ color }}>
                          {formulaProgress.attempts} attempts
                        </span>
                      ) : (
                        "Not started"
                      )}
                    </p>
                  </div>

                  {/* XP */}
                  <span
                    className="text-xs font-bold flex-shrink-0"
                    style={{ color: isCompleted ? "#22c55e" : color }}
                  >
                    {isCompleted ? "✓" : `+${formula.xpReward}`}
                  </span>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
