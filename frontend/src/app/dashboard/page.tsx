"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import XPDisplay from "@/components/dashboard/XPDisplay";
import ProgressTracker from "@/components/dashboard/ProgressTracker";
import Leaderboard from "@/components/dashboard/Leaderboard";
import { useAppStore } from "@/store/appStore";

export default function DashboardPage() {
  const [mounted, setMounted] = useState(false);
  const { username } = useAppStore((s) => s.user);
  const setUser = useAppStore((s) => s.setUser);
  const [nameInput, setNameInput] = useState("");

  useEffect(() => {
    setMounted(true);
  }, []);

  // If no username set, show onboarding
  if (mounted && !username) {
    return (
      <div className="flex flex-col min-h-screen ">
        <Navbar />
        <main className="flex-1 flex items-center justify-center pt-16 px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-md"
          >
            <div className="rounded-3xl border border-surface-border bg-surface/50 p-8 text-center backdrop-blur-sm">
              <span className="text-5xl mb-4 block">🧮</span>
              <h1 className="text-2xl font-bold font-[family-name:var(--font-poppins)] text-text-primary mb-2">
                Welcome to{" "}
                <span className="text-accent-gold">Visual</span>
                <span className="text-accent-indigo">Math</span>
              </h1>
              <p className="text-sm text-text-secondary mb-8">
                Enter your name to start tracking progress and earning XP.
              </p>

              <div className="flex flex-col gap-4">
                <input
                  type="text"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && nameInput.trim().length >= 2) {
                      setUser({ username: nameInput.trim() });
                    }
                  }}
                  placeholder="Your name..."
                  maxLength={20}
                  className="w-full rounded-xl border border-surface-border bg-surface/80 px-4 py-3 text-center text-sm text-text-primary placeholder:text-text-muted outline-none focus:border-accent-teal/30 transition-colors"
                />
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => {
                    if (nameInput.trim().length >= 2) {
                      setUser({ username: nameInput.trim() });
                    }
                  }}
                  disabled={nameInput.trim().length < 2}
                  className="w-full rounded-xl py-3 text-sm font-bold text-black transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                  style={{
                    background: "linear-gradient(135deg, #00F0FF, #A855F7)",
                    boxShadow:
                      nameInput.trim().length >= 2
                        ? "0 0 20px rgba(0,240,255,0.3)"
                        : "none",
                  }}
                >
                  Start Learning →
                </motion.button>
              </div>
            </div>
          </motion.div>
        </main>
      </div>
    );
  }

  if (!mounted) {
    return (
      <div className="flex flex-col min-h-screen ">
        <Navbar />
        <main className="flex-1 pt-24 px-6">
          <div className="mx-auto max-w-7xl animate-pulse">
            <div className="h-8 w-48 rounded-lg bg-surface-border mb-8" />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="h-64 rounded-2xl bg-surface-border" />
              <div className="h-64 rounded-2xl bg-surface-border lg:col-span-2" />
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen ">
      <Navbar />
      <main className="flex-1 pt-24 pb-16 px-6">
        <div className="mx-auto max-w-7xl">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-8"
          >
            <div className="flex items-center gap-3 mb-2">
              <span className="text-3xl">📊</span>
              <h1 className="text-3xl font-bold font-[family-name:var(--font-poppins)] text-text-primary">
                Dashboard
              </h1>
            </div>
            <p className="text-text-secondary">
              Track your progress, earn XP, and climb the leaderboard.
            </p>
          </motion.div>

          {/* Dashboard Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left column: XP + Leaderboard */}
            <div className="flex flex-col gap-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
              >
                <XPDisplay />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2 }}
              >
                <Leaderboard />
              </motion.div>
            </div>

            {/* Right column: Progress Tracker */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="lg:col-span-2"
            >
              <ProgressTracker />
            </motion.div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
