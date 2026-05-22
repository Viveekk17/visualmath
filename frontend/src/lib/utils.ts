import { type ClassValue, clsx } from "clsx";

/**
 * Merge Tailwind classes with clsx.
 * Note: In Phase 2, we'll add tailwind-merge for smarter deduplication.
 */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

/**
 * Format a number as XP display (e.g., 1500 → "1,500 XP")
 */
export function formatXP(xp: number): string {
  return `${xp.toLocaleString()} XP`;
}

/**
 * Calculate progress percentage across all formulas.
 */
export function calculateProgress(
  completedCount: number,
  totalCount: number
): number {
  if (totalCount === 0) return 0;
  return Math.round((completedCount / totalCount) * 100);
}

/**
 * Delay utility for animations/transitions.
 */
export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Generate a neon-glow CSS box-shadow string.
 */
export function neonGlow(color: string, intensity: "sm" | "md" | "lg" = "md"): string {
  const sizes = {
    sm: `0 0 8px ${color}66`,
    md: `0 0 16px ${color}66, 0 0 8px ${color}99`,
    lg: `0 0 32px ${color}4D, 0 0 16px ${color}66, 0 0 8px ${color}99`,
  };
  return sizes[intensity];
}
