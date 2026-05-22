"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import CategoryGrid from "@/components/sandbox/CategoryGrid";

export default function SandboxPage() {
  return (
    <div className="flex flex-col min-h-screen ">
      <Navbar />
      <main className="flex-1 pt-24 pb-16">
        {/* Header */}
        <div className="mx-auto max-w-7xl px-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-4"
          >
            <div className="flex items-center gap-3">
              <span className="text-3xl">🧪</span>
              <h1 className="text-3xl sm:text-4xl font-bold font-[family-name:var(--font-poppins)] text-text-primary">
                Formula Sandbox
              </h1>
            </div>
            <p className="max-w-lg text-text-secondary">
              Explore 10 essential mathematical formulas across 5 categories.
              Click any card to start an interactive learning session.
            </p>
          </motion.div>
        </div>

        {/* Category Grid */}
        <CategoryGrid />
      </main>
      <Footer />
    </div>
  );
}
