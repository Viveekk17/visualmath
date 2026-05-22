"use client";

import { motion } from "framer-motion";

interface AnimatedTitleProps {
  text: string;
  className?: string;
  delayStart?: number;
}

/**
 * Premium handwriting-reveal title.
 * Letters slide up with a brush-stroke feel,
 * using a warm gold → indigo → teal gradient across the text.
 */
export default function AnimatedTitle({
  text,
  className = "",
  delayStart = 0,
}: AnimatedTitleProps) {
  const words = text.split(" ");

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.12,
        delayChildren: delayStart,
      },
    },
  };

  const wordVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.04,
      },
    },
  };

  const letterVariants = {
    hidden: {
      opacity: 0,
      y: 60,
      filter: "blur(12px)",
      scale: 0.8,
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 120,
        damping: 14,
        mass: 0.8,
      },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className={`flex flex-wrap justify-center gap-x-5 ${className}`}
    >
      {words.map((word, wIdx) => (
        <motion.span
          key={`w-${wIdx}`}
          variants={wordVariants}
          className="inline-flex"
        >
          {word.split("").map((letter, lIdx) => (
            <motion.span
              key={`${wIdx}-${lIdx}`}
              variants={letterVariants}
              className="inline-block font-extrabold font-[family-name:var(--font-poppins)]"
              style={{
                background: `linear-gradient(135deg, #D4A574, #818CF8, #5EEAD4)`,
                backgroundSize: "200% 200%",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {letter}
            </motion.span>
          ))}
        </motion.span>
      ))}
    </motion.div>
  );
}
