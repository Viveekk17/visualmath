"use client";

import { forwardRef, useState, useEffect, RefObject } from "react";
import { motion } from "framer-motion";
import { type Formula, CATEGORY_COLORS, type FormulaCategory } from "@/lib/formulas";

interface VideoPlayerProps {
  formula: Formula;
  videoRef: RefObject<HTMLVideoElement | null>;
  isPlaying: boolean;
  currentTime: number;
  challengeActive: boolean;
  onTogglePlay: () => void;
  onSeek: (time: number) => void;
}

export default function VideoPlayer({
  formula,
  videoRef,
  isPlaying,
  currentTime,
  challengeActive,
  onTogglePlay,
  onSeek,
}: VideoPlayerProps) {
  const [duration, setDuration] = useState(120); // Default 2min
  const color = CATEGORY_COLORS[formula.category as FormulaCategory];

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      const handleLoaded = () => setDuration(video.duration || 120);
      video.addEventListener("loadedmetadata", handleLoaded);
      return () => video.removeEventListener("loadedmetadata", handleLoaded);
    }
  }, [videoRef]);

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Video container */}
      <div className="relative overflow-hidden rounded-2xl border border-surface-border bg-surface">
        {/* Simulated video — canvas-based math visualization */}
        <div className="relative aspect-video bg-gradient-to-br from-black via-surface to-black flex items-center justify-center">
          {/* Hidden real video element for time tracking */}
          <video
            ref={videoRef}
            className="hidden"
            preload="metadata"
          >
            <source src="" type="video/mp4" />
          </video>

          {/* Visual representation */}
          <div className="absolute inset-0 flex flex-col items-center justify-center p-8">
            {/* Grid bg */}
            <div
              className="absolute inset-0 opacity-[0.04]"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
            />

            {/* Formula display */}
            <motion.div
              key={formula.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative z-10 flex flex-col items-center gap-6"
            >
              <span className="text-5xl">{formula.icon}</span>
              <h3
                className="text-xl font-bold font-[family-name:var(--font-poppins)]"
                style={{ color }}
              >
                {formula.name}
              </h3>
              <div
                className="rounded-xl border px-8 py-4 text-lg font-mono"
                style={{
                  borderColor: `${color}30`,
                  backgroundColor: `${color}08`,
                  color: "#fafafa",
                }}
                dangerouslySetInnerHTML={{
                  __html: `\\[${formula.latex}\\]`,
                }}
              />
              <p className="max-w-sm text-center text-sm text-text-secondary">
                {formula.description}
              </p>
            </motion.div>

            {/* Animated time indicator */}
            <motion.div
              className="absolute bottom-4 right-4 rounded-lg border border-surface-border bg-surface/80 px-3 py-1.5 text-xs font-mono text-text-secondary backdrop-blur-sm"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              {isPlaying ? "▶ PLAYING" : challengeActive ? "⏸ CHALLENGE" : "⏸ PAUSED"}
            </motion.div>
          </div>

          {/* Challenge overlay */}
          {challengeActive && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 z-20 flex items-center justify-center bg-surface/80 backdrop-blur-sm"
            >
              <div
                className="rounded-2xl border px-8 py-6 text-center"
                style={{
                  borderColor: `${color}40`,
                  backgroundColor: `${color}10`,
                }}
              >
                <p className="text-lg font-bold" style={{ color }}>
                  ⏸ Challenge Time!
                </p>
                <p className="mt-1 text-sm text-text-secondary">
                  Complete the challenge on the right to continue →
                </p>
              </div>
            </motion.div>
          )}
        </div>

        {/* Progress bar */}
        <div className="relative h-1 bg-surface-border">
          <motion.div
            className="h-full rounded-r-full"
            style={{
              backgroundColor: color,
              width: `${progressPercent}%`,
              boxShadow: `0 0 8px ${color}60`,
            }}
            transition={{ duration: 0.3 }}
          />

          {/* Timestamp markers */}
          {formula.timestamps.map((ts) => (
            <button
              key={ts.time}
              onClick={() => onSeek(ts.time)}
              className="absolute top-1/2 -translate-y-1/2 h-3 w-3 rounded-full border-2 border-black cursor-pointer hover:scale-150 transition-transform"
              style={{
                left: `${(ts.time / duration) * 100}%`,
                backgroundColor: color,
                boxShadow: `0 0 6px ${color}80`,
              }}
              title={`Challenge at ${formatTime(ts.time)}`}
            />
          ))}
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onTogglePlay}
            disabled={challengeActive}
            className={`flex h-10 w-10 items-center justify-center rounded-full border transition-all ${
              challengeActive
                ? "border-surface-border bg-white/5 text-text-muted cursor-not-allowed"
                : "border-surface-border bg-white/10 text-white hover:bg-white/20 cursor-pointer"
            }`}
          >
            {isPlaying ? "⏸" : "▶"}
          </motion.button>

          <span className="text-xs font-mono text-text-muted">
            {formatTime(currentTime)} / {formatTime(duration)}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span
            className="rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider"
            style={{
              backgroundColor: `${color}15`,
              color: color,
              border: `1px solid ${color}30`,
            }}
          >
            {formula.category}
          </span>
        </div>
      </div>
    </div>
  );
}
