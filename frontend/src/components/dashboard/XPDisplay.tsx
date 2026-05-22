"use client";

import { motion } from "framer-motion";
import { useAppStore } from "@/store/appStore";
import { Zap, Medal as MedalIcon, Calculator } from "lucide-react";

export default function XPDisplay() {
  const { username, xp, level, completedFormulas } = useAppStore((s) => s.user);

  const xpForCurrentLevel = (level - 1) * 500;
  const xpForNextLevel = level * 500;
  const xpInLevel = xp - xpForCurrentLevel;
  const xpNeeded = xpForNextLevel - xpForCurrentLevel;
  const levelProgress = (xpInLevel / xpNeeded) * 100;

  return (
    <div className="rounded-2xl border border-surface-border bg-surface/50 p-6">
      {/* Header with avatar */}
      <div className="flex items-center gap-4 mb-6">
        <div className="relative">
          <div
            className="flex h-14 w-14 items-center justify-center rounded-2xl text-2xl font-bold"
            style={{
              background: "linear-gradient(135deg, #00F0FF20, #A855F720)",
              border: "1px solid rgba(168,85,247,0.3)",
            }}
          >
            {username ? username.charAt(0).toUpperCase() : <Calculator className="text-white/50" />}
          </div>
          {/* Level badge */}
          <div
            className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold text-black"
            style={{
              background: "linear-gradient(135deg, #00F0FF, #A855F7)",
              boxShadow: "0 0 8px rgba(0,240,255,0.4)",
            }}
          >
            {level}
          </div>
        </div>

        <div>
          <h3 className="text-lg font-bold font-[family-name:var(--font-poppins)] text-text-primary">
            {username || "Student"}
          </h3>
          <p className="text-xs text-text-muted">
            Level {level} · {completedFormulas.length} formulas mastered
          </p>
        </div>
      </div>

      {/* XP Bar */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-text-muted">Level Progress</span>
          <span className="text-xs font-mono text-accent-teal">
            {xpInLevel.toLocaleString()} / {xpNeeded.toLocaleString()} XP
          </span>
        </div>
        <div className="relative h-3 w-full rounded-full bg-surface-border overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${levelProgress}%` }}
            transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
            className="h-full rounded-full"
            style={{
              background: "linear-gradient(90deg, #00F0FF, #A855F7)",
              boxShadow: "0 0 12px rgba(0,240,255,0.4)",
            }}
          />
          {/* Shimmer effect */}
          <motion.div
            animate={{ x: ["0%", "200%"] }}
            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
            className="absolute inset-0 h-full w-1/3"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)",
            }}
          />
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: "Total XP", value: xp.toLocaleString(), color: "#00F0FF", icon: <Zap size={18} /> },
          { label: "Level", value: level.toString(), color: "#A855F7", icon: <MedalIcon size={18} /> },
          {
            label: "Formulas",
            value: `${completedFormulas.length}/10`,
            color: "#EC4899",
            icon: <Calculator size={18} />,
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col items-center gap-1 rounded-xl border border-surface-border bg-surface/80 p-3"
          >
            <span className="text-lg">{stat.icon}</span>
            <span
              className="text-xl font-bold font-[family-name:var(--font-poppins)]"
              style={{ color: stat.color }}
            >
              {stat.value}
            </span>
            <span className="text-[10px] text-text-muted">{stat.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
