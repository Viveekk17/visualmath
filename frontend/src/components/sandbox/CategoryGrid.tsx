"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import NeonBadge from "../shared/NeonBadge";
import FormulaCard from "./FormulaCard";
import {
  formulas,
  categories,
  CATEGORY_COLORS,
  getFormulasByCategory,
  type FormulaCategory,
} from "@/lib/formulas";

export default function CategoryGrid() {
  const [activeCategory, setActiveCategory] = useState<FormulaCategory | "All">(
    "All"
  );
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const filteredFormulas =
    activeCategory === "All"
      ? formulas
      : getFormulasByCategory(activeCategory);

  // Re-typeset MathJax when formulas change
  useEffect(() => {
    if (mounted && typeof window !== "undefined" && (window as any).MathJax) {
      setTimeout(() => {
        (window as any).MathJax.typesetPromise?.();
      }, 100);
    }
  }, [activeCategory, mounted]);

  return (
    <div className="mx-auto max-w-7xl px-6">
      {/* Category filter tabs */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="mb-10 flex flex-wrap items-center gap-2"
      >
        <NeonBadge
          label="All"
          color="#fafafa"
          size="md"
          active={activeCategory === "All"}
          onClick={() => setActiveCategory("All")}
        />
        {categories.map((cat) => (
          <NeonBadge
            key={cat}
            label={cat}
            color={CATEGORY_COLORS[cat]}
            size="md"
            active={activeCategory === cat}
            onClick={() => setActiveCategory(cat)}
          />
        ))}
      </motion.div>

      {/* Formula count */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="mb-6 text-sm text-text-muted"
      >
        Showing{" "}
        <span className="text-text-secondary font-medium">
          {filteredFormulas.length}
        </span>{" "}
        formula{filteredFormulas.length !== 1 ? "s" : ""}
        {activeCategory !== "All" && (
          <>
            {" "}
            in{" "}
            <span
              className="font-medium"
              style={{ color: CATEGORY_COLORS[activeCategory] }}
            >
              {activeCategory}
            </span>
          </>
        )}
      </motion.p>

      {/* Cards Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
      >
        <AnimatePresence mode="popLayout">
          {filteredFormulas.map((formula, index) => (
            <FormulaCard key={formula.id} formula={formula} index={index} />
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
