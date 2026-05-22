"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface GlowButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "cyan" | "purple" | "pink" | "teal" | "indigo" | "gold";
  size?: "sm" | "md" | "lg";
  className?: string;
  disabled?: boolean;
}

const colorMap = {
  teal: {
    border: "border-accent-teal/30",
    bg: "bg-accent-teal/10",
    text: "text-accent-teal",
    hoverBg: "hover:bg-accent-teal/20",
    hoverBorder: "hover:border-accent-teal/50",
    glow: "0 0 16px rgba(94,234,212,0.3), 0 0 8px rgba(94,234,212,0.4)",
  },
  indigo: {
    border: "border-accent-indigo/30",
    bg: "bg-accent-indigo/10",
    text: "text-accent-indigo",
    hoverBg: "hover:bg-accent-indigo/20",
    hoverBorder: "hover:border-accent-indigo/50",
    glow: "0 0 16px rgba(129,140,248,0.3), 0 0 8px rgba(129,140,248,0.4)",
  },
  gold: {
    border: "border-accent-gold/30",
    bg: "bg-accent-gold/10",
    text: "text-accent-gold",
    hoverBg: "hover:bg-accent-gold/20",
    hoverBorder: "hover:border-accent-gold/50",
    glow: "0 0 16px rgba(212,165,116,0.3), 0 0 8px rgba(212,165,116,0.4)",
  },
  // Keep old names mapped to new colors so existing code doesn't break
  cyan: {
    border: "border-accent-teal/30",
    bg: "bg-accent-teal/10",
    text: "text-accent-teal",
    hoverBg: "hover:bg-accent-teal/20",
    hoverBorder: "hover:border-accent-teal/50",
    glow: "0 0 16px rgba(94,234,212,0.3), 0 0 8px rgba(94,234,212,0.4)",
  },
  purple: {
    border: "border-accent-indigo/30",
    bg: "bg-accent-indigo/10",
    text: "text-accent-indigo",
    hoverBg: "hover:bg-accent-indigo/20",
    hoverBorder: "hover:border-accent-indigo/50",
    glow: "0 0 16px rgba(129,140,248,0.3), 0 0 8px rgba(129,140,248,0.4)",
  },
  pink: {
    border: "border-accent-rose/30",
    bg: "bg-accent-rose/10",
    text: "text-accent-rose",
    hoverBg: "hover:bg-accent-rose/20",
    hoverBorder: "hover:border-accent-rose/50",
    glow: "0 0 16px rgba(232,121,160,0.3), 0 0 8px rgba(232,121,160,0.4)",
  },
};

const sizeMap = {
  sm: "px-4 py-1.5 text-xs",
  md: "px-6 py-2.5 text-sm",
  lg: "px-8 py-3 text-base",
};

export default function GlowButton({
  children,
  href,
  onClick,
  variant = "cyan",
  size = "md",
  className = "",
  disabled = false,
}: GlowButtonProps) {
  const colors = colorMap[variant];
  const sizeClass = sizeMap[size];

  const baseClasses = `inline-flex items-center justify-center gap-2 rounded-full border font-semibold transition-all duration-300 ${colors.border} ${colors.bg} ${colors.text} ${colors.hoverBg} ${colors.hoverBorder} ${sizeClass} ${className}`;

  const motionProps = {
    whileHover: disabled
      ? {}
      : {
          scale: 1.03,
          boxShadow: colors.glow,
        },
    whileTap: disabled ? {} : { scale: 0.97 },
    transition: { type: "spring", stiffness: 400, damping: 17 },
  };

  if (href) {
    return (
      <motion.a
        href={href}
        className={baseClasses}
        {...motionProps}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${disabled ? "opacity-40 cursor-not-allowed" : "cursor-pointer"}`}
      {...motionProps}
    >
      {children}
    </motion.button>
  );
}
