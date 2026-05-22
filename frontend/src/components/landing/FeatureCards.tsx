"use client";

import { motion } from "framer-motion";
import SineWaveDivider from "../shared/SineWaveDivider";
import { PlayCircle, TrendingUp, Sparkles, Trophy, BookOpen, Zap } from "lucide-react";

const features = [
  {
    icon: <PlayCircle size={20} />,
    title: "Synchronized Learning",
    description:
      "Videos pause at critical moments presenting interactive math challenges. You learn by solving — not watching.",
    color: "#D4A574",
    mathSymbol: "∫",
  },
  {
    icon: <TrendingUp size={20} />,
    title: "Live Graphing",
    description:
      "Manipulate equations in real-time with interactive coordinate systems. See how each variable transforms the graph.",
    color: "#818CF8",
    mathSymbol: "f(x)",
  },
  {
    icon: <Sparkles size={20} />,
    title: "AI Tutor",
    description:
      "Personalized hints powered by Gemini. Get step-by-step explanations matched to your learning pace.",
    color: "#5EEAD4",
    mathSymbol: "∇",
  },
  {
    icon: <Trophy size={20} />,
    title: "Gamified Mastery",
    description:
      "Earn XP, level up, and compete on the leaderboard. First-try bonuses reward deep understanding.",
    color: "#E879A0",
    mathSymbol: "Σ",
  },
  {
    icon: <BookOpen size={20} />,
    title: "K-10 Curriculum",
    description:
      "10 essential formulas spanning Algebra, Geometry, Trigonometry, Statistics, and Physics.",
    color: "#F5A623",
    mathSymbol: "π",
  },
  {
    icon: <Zap size={20} />,
    title: "Instant Feedback",
    description:
      "Submit answers and receive immediate scoring with detailed solution walkthroughs.",
    color: "#818CF8",
    mathSymbol: "=",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

export default function FeatureCards() {
  return (
    <section className="relative py-20 px-6">
      {/* Sine wave separator at top */}
      <SineWaveDivider
        color="rgba(129, 140, 248, 0.1)"
        amplitude={15}
        className="absolute top-0 left-0 right-0"
      />

      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs uppercase tracking-[0.3em] text-accent-gold/70 mb-3 block"
          >
            Why choose us
          </motion.span>
          <h2 className="text-3xl sm:text-4xl font-bold font-[family-name:var(--font-poppins)] text-text-primary mb-4">
            Mathematics,{" "}
            <span
              className="bg-gradient-to-r from-accent-gold via-accent-indigo to-accent-teal bg-clip-text"
              style={{ WebkitTextFillColor: "transparent" }}
            >
              reimagined
            </span>
          </h2>
          <p className="max-w-md mx-auto text-text-secondary text-sm">
            A next-generation platform designed to make math
            intuitive, interactive, and genuinely enjoyable.
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={cardVariants}
              whileHover={{
                y: -6,
                transition: { duration: 0.25, ease: "easeOut" },
              }}
              className="group relative overflow-hidden rounded-2xl border border-surface-border bg-surface/60 p-7 backdrop-blur-sm transition-all duration-500 hover:border-surface-border cursor-default"
            >
              {/* Math symbol watermark on hover */}
              <motion.span
                className="absolute right-4 top-4 font-mono text-6xl font-bold pointer-events-none"
                initial={{ opacity: 0, scale: 0.5, rotate: -15 }}
                whileHover={{ opacity: 0.04, scale: 1, rotate: 0 }}
                style={{ color: feature.color }}
                transition={{ duration: 0.4 }}
              >
                {feature.mathSymbol}
              </motion.span>

              {/* Hover math symbol watermark (using group-hover) */}
              <span
                className="absolute right-4 top-3 font-mono text-7xl font-bold pointer-events-none opacity-0 group-hover:opacity-[0.04] transition-opacity duration-500"
                style={{ color: feature.color }}
              >
                {feature.mathSymbol}
              </span>

              {/* Top border gradient */}
              <div
                className="absolute inset-x-0 top-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: `linear-gradient(90deg, transparent, ${feature.color}50, transparent)`,
                }}
              />

              {/* Icon */}
              <div
                className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl text-xl transition-transform duration-300 group-hover:scale-110"
                style={{
                  backgroundColor: `${feature.color}08`,
                  border: `1px solid ${feature.color}15`,
                }}
              >
                {feature.icon}
              </div>

              {/* Title */}
              <h3 className="mb-2.5 text-base font-semibold text-text-primary">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-sm leading-relaxed text-text-muted group-hover:text-text-secondary transition-colors duration-300">
                {feature.description}
              </p>

              {/* Bottom hover glow */}
              <div
                className="pointer-events-none absolute -bottom-20 left-1/2 -translate-x-1/2 h-40 w-40 rounded-full opacity-0 blur-[60px] transition-opacity duration-700 group-hover:opacity-100"
                style={{ backgroundColor: `${feature.color}08` }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Sine wave at bottom */}
      <SineWaveDivider
        color="rgba(212, 165, 116, 0.08)"
        amplitude={12}
        frequency={0.015}
        speed={0.02}
        className="absolute bottom-0 left-0 right-0"
      />
    </section>
  );
}
