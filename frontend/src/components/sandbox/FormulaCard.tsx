"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Formula, CATEGORY_COLORS, type FormulaCategory } from "@/lib/formulas";

interface FormulaCardProps {
  formula: Formula;
  index: number;
}

export default function FormulaCard({ formula, index }: FormulaCardProps) {
  const color = CATEGORY_COLORS[formula.category as FormulaCategory];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="h-full"
    >
      <Link href={`/learn/${formula.id}`}>
        <motion.div
          whileHover={{
            y: -8,
            scale: 1.02,
            transition: { type: "spring", stiffness: 300, damping: 20 },
          }}
          className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-surface-border bg-surface/50 p-6 backdrop-blur-sm transition-all duration-300 hover:border-surface-border hover:bg-surface-hover/80 hover:shadow-2xl cursor-pointer"
        >
          {/* Top gradient accent */}
          <div
            className="absolute inset-x-0 top-0 h-[2px] opacity-60 group-hover:opacity-100 transition-opacity"
            style={{
              background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
            }}
          />

          {/* Header row */}
          <div className="flex items-start justify-between mb-4">
            <div
              className="flex h-11 w-11 items-center justify-center rounded-xl text-xl"
              style={{
                backgroundColor: `${color}12`,
                border: `1px solid ${color}25`,
              }}
            >
              {formula.icon}
            </div>

            {/* Difficulty dots */}
            <div className="flex gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <div
                  key={i}
                  className="h-1.5 w-1.5 rounded-full transition-colors"
                  style={{
                    backgroundColor:
                      i < formula.difficulty ? color : `${color}20`,
                    boxShadow:
                      i < formula.difficulty ? `0 0 4px ${color}60` : "none",
                  }}
                />
              ))}
            </div>
          </div>

          {/* Category badge */}
          <span
            className="mb-2 inline-flex w-fit rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider"
            style={{
              backgroundColor: `${color}12`,
              color: color,
              border: `1px solid ${color}20`,
            }}
          >
            {formula.category}
          </span>

          {/* Name */}
          <h3 className="mb-2 text-base font-bold text-text-primary group-hover:text-white transition-colors">
            {formula.name}
          </h3>

          {/* LaTeX formula preview */}
          <div
            className="mb-3 rounded-lg border border-surface-border bg-surface/80 px-4 py-3 text-center font-mono text-sm text-text-secondary overflow-hidden"
            dangerouslySetInnerHTML={{
              __html: `\\(${formula.latex}\\)`,
            }}
          />

          {/* Description */}
          <p className="mb-4 flex-1 text-xs leading-relaxed text-text-muted line-clamp-2">
            {formula.description}
          </p>

          {/* Footer */}
          <div className="flex items-center justify-between border-t border-surface-border pt-3">
            <span
              className="text-xs font-semibold"
              style={{ color }}
            >
              +{formula.xpReward} XP
            </span>
            <span className="text-xs text-text-muted group-hover:text-text-secondary transition-colors">
              Start Learning →
            </span>
          </div>

          {/* Hover glow */}
          <div
            className="pointer-events-none absolute -bottom-16 -right-16 h-32 w-32 rounded-full opacity-0 blur-[50px] transition-opacity duration-500 group-hover:opacity-100"
            style={{ backgroundColor: `${color}12` }}
          />
        </motion.div>
      </Link>
    </motion.div>
  );
}
