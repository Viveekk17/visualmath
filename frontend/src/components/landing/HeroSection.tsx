"use client";

import { motion } from "framer-motion";
import AnimatedTitle from "./AnimatedTitle";
import GlowButton from "../shared/GlowButton";



export default function HeroSection() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-16">
      {/* Content */}
      <div className="relative z-10 flex flex-col items-center gap-8 text-center">
        {/* (Removed orbiting formulas to clean up the UI and prevent stacking) */}

        {/* Top line — drawn like a ruler mark */}
        <motion.div
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: 80, opacity: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
          className="h-px"
          style={{
            background: "linear-gradient(90deg, transparent, #D4A574, transparent)",
          }}
        />

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="rounded-full border border-accent-gold/20 bg-accent-gold/5 px-5 py-2 text-xs font-medium text-accent-gold tracking-wider uppercase"
        >
          Interactive K-10 Mathematics
        </motion.div>

        {/* Title */}
        <AnimatedTitle
          text="VisualMath"
          className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl"
          delayStart={0.6}
        />

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.4 }}
          className="max-w-xl text-lg text-text-secondary leading-relaxed"
        >
          Where equations come alive. Master formulas through{" "}
          <span className="text-accent-gold font-medium">synchronized tutorials</span>,{" "}
          <span className="text-accent-indigo font-medium">interactive graphing</span>, and{" "}
          <span className="text-accent-teal font-medium">AI-driven guidance</span>.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.8 }}
          className="flex flex-col sm:flex-row items-center gap-4 mt-2"
        >
          <GlowButton href="/sandbox" variant="teal" size="lg">
            Explore Formulas →
          </GlowButton>
          <GlowButton href="/dashboard" variant="indigo" size="lg">
            My Dashboard
          </GlowButton>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 2.1 }}
          className="mt-10 flex items-center gap-10 rounded-2xl border border-surface-border bg-surface/40 px-10 py-5 backdrop-blur-md"
        >
          {[
            { value: "10", label: "Formulas", color: "#D4A574" },
            { value: "5", label: "Categories", color: "#818CF8" },
            { value: "∞", label: "AI Hints", color: "#5EEAD4" },
          ].map((stat, i) => (
            <div key={stat.label} className="flex flex-col items-center gap-1.5">
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 200,
                  damping: 12,
                  delay: 2.3 + i * 0.15,
                }}
                className="text-3xl font-bold font-[family-name:var(--font-poppins)]"
                style={{ color: stat.color }}
              >
                {stat.value}
              </motion.span>
              <span className="text-[11px] text-text-muted uppercase tracking-wider">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator with sine wave */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3 }}
        className="absolute bottom-8 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] text-text-muted tracking-widest uppercase">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="h-7 w-4 rounded-full border border-text-muted/20 flex items-start justify-center pt-1.5"
        >
          <div className="h-1.5 w-0.5 rounded-full bg-accent-gold/50" />
        </motion.div>
      </motion.div>
    </section>
  );
}
