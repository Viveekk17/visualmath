"use client";

import { motion } from "framer-motion";

/**
 * Animated geometric construction — draws mathematical shapes
 * (circles, triangles, axes) as if being constructed with a compass and ruler.
 * Purely decorative, creates a "living textbook" feel.
 */

export default function GeometricConstruction({
  className = "",
}: {
  className?: string;
}) {
  const drawVariants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: (delay: number) => ({
      pathLength: 1,
      opacity: 1,
      transition: {
        pathLength: { duration: 2.5, delay, ease: "easeInOut" },
        opacity: { duration: 0.5, delay },
      },
    }),
  };

  return (
    <div className={`pointer-events-none ${className}`}>
      <svg
        viewBox="0 0 400 400"
        fill="none"
        className="w-full h-full"
        style={{ opacity: "var(--geometry-opacity)" }}
      >
        {/* Coordinate axes */}
        <motion.line
          x1="200" y1="0" x2="200" y2="400"
          stroke="#818CF8"
          strokeWidth="0.5"
          variants={drawVariants}
          initial="hidden"
          animate="visible"
          custom={0}
        />
        <motion.line
          x1="0" y1="200" x2="400" y2="200"
          stroke="#818CF8"
          strokeWidth="0.5"
          variants={drawVariants}
          initial="hidden"
          animate="visible"
          custom={0.2}
        />

        {/* Unit circle */}
        <motion.circle
          cx="200" cy="200" r="120"
          stroke="#D4A574"
          strokeWidth="1"
          variants={drawVariants}
          initial="hidden"
          animate="visible"
          custom={0.8}
        />

        {/* Golden ratio triangle */}
        <motion.polygon
          points="200,80 320,320 80,320"
          stroke="#5EEAD4"
          strokeWidth="0.8"
          fill="none"
          variants={drawVariants}
          initial="hidden"
          animate="visible"
          custom={1.5}
        />

        {/* Angle arc */}
        <motion.path
          d="M 220 200 A 20 20 0 0 1 200 180"
          stroke="#E879A0"
          strokeWidth="1"
          variants={drawVariants}
          initial="hidden"
          animate="visible"
          custom={2}
        />

        {/* Sine curve */}
        <motion.path
          d="M 80 200 Q 110 140, 140 200 Q 170 260, 200 200 Q 230 140, 260 200 Q 290 260, 320 200"
          stroke="#818CF8"
          strokeWidth="0.8"
          variants={drawVariants}
          initial="hidden"
          animate="visible"
          custom={2.5}
        />

        {/* Fibonacci spiral approximation */}
        <motion.path
          d="M 200 200 Q 200 160, 240 160 Q 280 160, 280 200 Q 280 260, 220 260 Q 140 260, 140 180"
          stroke="#F5A623"
          strokeWidth="0.8"
          variants={drawVariants}
          initial="hidden"
          animate="visible"
          custom={3}
        />

        {/* Small dots at intersections */}
        {[
          [200, 80],
          [320, 320],
          [80, 320],
          [320, 200],
          [200, 320],
        ].map(([cx, cy], i) => (
          <motion.circle
            key={i}
            cx={cx}
            cy={cy}
            r="2"
            fill="#D4A574"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 0.5, scale: 1 }}
            transition={{ delay: 1.5 + i * 0.3, duration: 0.4 }}
          />
        ))}

        {/* Tick marks on axes */}
        {Array.from({ length: 9 }).map((_, i) => {
          const pos = (i + 1) * 40;
          return (
            <g key={i}>
              <motion.line
                x1={pos} y1="197" x2={pos} y2="203"
                stroke="#818CF8" strokeWidth="0.5"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.4 }}
                transition={{ delay: 0.5 + i * 0.05 }}
              />
              <motion.line
                x1="197" y1={pos} x2="203" y2={pos}
                stroke="#818CF8" strokeWidth="0.5"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.4 }}
                transition={{ delay: 0.5 + i * 0.05 }}
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
