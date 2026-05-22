"use client";

import { useState } from "react";
import Navbar from "@/components/shared/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import FeatureCards from "@/components/landing/FeatureCards";
import Footer from "@/components/shared/Footer";
import { Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const [magicEnabled, setMagicEnabled] = useState(true);

  return (
    <div className="flex flex-col min-h-screen  relative">
      <Navbar />
      <main className={`flex-1 ${magicEnabled ? "magic-text-enabled" : ""}`}>
        <HeroSection />
        <FeatureCards />
      </main>
      <Footer />

      {/* Floating Toggle Button for Magic Text */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.5 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setMagicEnabled(!magicEnabled)}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full border border-surface-border bg-surface/80 backdrop-blur-xl px-4 py-2 text-sm text-text-primary shadow-2xl transition-colors hover:border-accent-gold/40 hover:bg-surface"
      >
        <Sparkles
          size={16}
          className={magicEnabled ? "text-accent-gold" : "text-text-muted"}
        />
        <span className={magicEnabled ? "font-medium" : "text-text-muted"}>
          Magic Text: {magicEnabled ? "ON" : "OFF"}
        </span>
      </motion.button>
    </div>
  );
}
