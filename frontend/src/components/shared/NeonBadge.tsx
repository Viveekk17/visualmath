"use client";

import { motion } from "framer-motion";

interface NeonBadgeProps {
  label: string;
  color?: string;
  size?: "sm" | "md";
  active?: boolean;
  onClick?: () => void;
}

export default function NeonBadge({
  label,
  color = "#00F0FF",
  size = "sm",
  active = false,
  onClick,
}: NeonBadgeProps) {
  const sizeClasses = size === "sm" ? "px-3 py-1 text-xs" : "px-4 py-1.5 text-sm";

  return (
    <motion.span
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={onClick ? { scale: 0.95 } : {}}
      className={`inline-flex items-center rounded-full border font-medium transition-all duration-200 ${sizeClasses} ${
        onClick ? "cursor-pointer" : ""
      }`}
      style={{
        borderColor: active ? `${color}80` : `${color}30`,
        backgroundColor: active ? `${color}20` : `${color}08`,
        color: active ? color : `${color}CC`,
        boxShadow: active ? `0 0 12px ${color}30` : "none",
      }}
    >
      {label}
    </motion.span>
  );
}
