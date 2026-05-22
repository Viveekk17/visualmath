"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useAppStore } from "@/store/appStore";
import { Crown, Medal } from "lucide-react";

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

const RANK_STYLES = [
  { gradient: "from-yellow-500/20 to-amber-600/10", border: "border-yellow-500/30" },
  { gradient: "from-gray-300/20 to-gray-400/10", border: "border-gray-400/30" },
  { gradient: "from-orange-600/20 to-orange-700/10", border: "border-orange-600/30" },
];

export default function Leaderboard() {
  const currentUser = useAppStore((s) => s.user);
  const [entries, setEntries] = useState(MOCK_LEADERBOARD);

  // Insert current user into leaderboard if they have XP
  useEffect(() => {
    if (currentUser.username && currentUser.xp > 0) {
      const combined = [
        ...MOCK_LEADERBOARD.filter(
          (e) => e.username !== currentUser.username
        ),
        {
          username: currentUser.username,
          xp: currentUser.xp,
          level: currentUser.level,
          completedCount: currentUser.completedFormulas.length,
        },
      ];
      combined.sort((a, b) => b.xp - a.xp);
      setEntries(combined.slice(0, 10));
    }
  }, [currentUser]);

  return (
    <div className="rounded-2xl border border-surface-border bg-surface/50 p-6">
      <div className="flex items-center gap-3 mb-6">
        <span className="text-xl">🏆</span>
        <h3 className="text-lg font-bold font-[family-name:var(--font-poppins)] text-text-primary">
          Leaderboard
        </h3>
      </div>

      <div className="flex flex-col gap-2">
        {entries.map((entry, index) => {
          const isCurrentUser = entry.username === currentUser.username;
          const rankStyle = index < 3 ? RANK_STYLES[index] : null;

          return (
            <motion.div
              key={entry.username}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className={`flex items-center gap-3 rounded-xl border px-4 py-3 transition-colors ${
                isCurrentUser
                  ? "border-accent-teal/30 bg-accent-teal/5"
                  : rankStyle
                  ? `${rankStyle.border} bg-gradient-to-r ${rankStyle.gradient}`
                  : "border-surface-border bg-surface/80"
              }`}
            >
              {/* Rank */}
              <div className="w-8 flex-shrink-0 text-center flex justify-center items-center">
                {index === 0 ? (
                  <Crown size={16} className="text-[#FFD700]" />
                ) : index === 1 ? (
                  <Medal size={16} className="text-[#C0C0C0]" />
                ) : index === 2 ? (
                  <Medal size={16} className="text-[#CD7F32]" />
                ) : (
                  <span className="text-sm font-mono text-text-muted">
                    #{index + 1}
                  </span>
                )}
              </div>

              {/* Avatar + Name */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <div
                    className="flex h-7 w-7 items-center justify-center rounded-lg text-xs font-bold"
                    style={{
                      background: isCurrentUser
                        ? "linear-gradient(135deg, #00F0FF30, #A855F730)"
                        : "rgba(255,255,255,0.05)",
                      border: `1px solid ${
                        isCurrentUser ? "rgba(0,240,255,0.3)" : "rgba(255,255,255,0.06)"
                      }`,
                      color: isCurrentUser ? "#00F0FF" : "#a1a1aa",
                    }}
                  >
                    {entry.username.charAt(0)}
                  </div>
                  <span
                    className={`text-sm font-medium truncate ${
                      isCurrentUser ? "text-accent-teal" : "text-text-primary"
                    }`}
                  >
                    {entry.username}
                    {isCurrentUser && (
                      <span className="ml-1 text-[10px] text-text-muted">
                        (you)
                      </span>
                    )}
                  </span>
                </div>
              </div>

              {/* Stats */}
              <div className="flex items-center gap-4 flex-shrink-0">
                <div className="text-right">
                  <p className="text-sm font-bold text-accent-teal">
                    {entry.xp.toLocaleString()}
                  </p>
                  <p className="text-[10px] text-text-muted">XP</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-accent-indigo">
                    Lv.{entry.level}
                  </p>
                  <p className="text-[10px] text-text-muted">Level</p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
