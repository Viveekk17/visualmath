/**
 * VisualMath — 10 Categorized K-10 Mathematical Formulas
 *
 * Each formula includes metadata for rendering, graphing,
 * and the synchronized video/widget experience.
 */

import { ReactNode } from "react";
import { Calculator, Triangle, Circle, Cylinder, Ratio, ChartBar, Rocket, Ruler } from "lucide-react";

export type FormulaCategory =
  | "Algebra"
  | "Geometry"
  | "Trigonometry"
  | "Statistics"
  | "Physics";

export interface FormulaTimestamp {
  /** Seconds into the video when a challenge triggers */
  time: number;
  /** The challenge prompt shown to the student */
  challengePrompt: string;
  /** The expected answer (for auto-grading) */
  expectedAnswer: string;
}

export interface Formula {
  id: string;
  name: string;
  category: FormulaCategory;
  /** LaTeX string for MathJax rendering */
  latex: string;
  /** Plain English description */
  description: string;
  /** Difficulty 1-5 */
  difficulty: number;
  /** Color accent for this formula's category */
  accentColor: string;
  /** Icon component for quick visual identification */
  icon: ReactNode;
  /** XP reward for completing this formula */
  xpReward: number;
  /** Timestamp-based challenges for the synced video player */
  timestamps: FormulaTimestamp[];
  /** JSXGraph configuration hint (used in Phase 3) */
  graphType: "line" | "parabola" | "circle" | "triangle" | "bar" | "none";
}

export const CATEGORY_COLORS: Record<FormulaCategory, string> = {
  Algebra: "#818CF8",     // indigo
  Geometry: "#D4A574",    // warm gold
  Trigonometry: "#E879A0", // muted rose
  Statistics: "#5EEAD4",  // soft teal
  Physics: "#F5A623",     // amber
};

export const formulas: Formula[] = [
  // ─── ALGEBRA ─────────────────────────────────────────
  {
    id: "quadratic-formula",
    name: "Quadratic Formula",
    category: "Algebra",
    latex: "x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}",
    description:
      "Solves any quadratic equation ax² + bx + c = 0. The discriminant (b² - 4ac) determines the nature of roots.",
    difficulty: 3,
    accentColor: CATEGORY_COLORS.Algebra,
    icon: <Calculator size={20} />,
    xpReward: 150,
    timestamps: [
      {
        time: 30,
        challengePrompt: "Solve x² + 5x + 6 = 0 using the quadratic formula.",
        expectedAnswer: "x = -2, x = -3",
      },
      {
        time: 90,
        challengePrompt: "What is the discriminant of 2x² - 4x + 2 = 0?",
        expectedAnswer: "0",
      },
    ],
    graphType: "parabola",
  },
  {
    id: "linear-equation",
    name: "Linear Equations",
    category: "Algebra",
    latex: "y = mx + c",
    description:
      "The slope-intercept form of a straight line. 'm' is the gradient (slope) and 'c' is the y-intercept.",
    difficulty: 1,
    accentColor: CATEGORY_COLORS.Algebra,
    icon: <Calculator size={20} />,
    xpReward: 80,
    timestamps: [
      {
        time: 20,
        challengePrompt:
          "What is the slope and y-intercept of y = 3x + 2?",
        expectedAnswer: "slope = 3, y-intercept = 2",
      },
    ],
    graphType: "line",
  },

  // ─── GEOMETRY ────────────────────────────────────────
  {
    id: "pythagorean-theorem",
    name: "Pythagorean Theorem",
    category: "Geometry",
    latex: "a^2 + b^2 = c^2",
    description:
      "In a right-angled triangle, the square of the hypotenuse equals the sum of squares of the other two sides.",
    difficulty: 2,
    accentColor: CATEGORY_COLORS.Geometry,
    icon: <Ruler size={20} />,
    xpReward: 120,
    timestamps: [
      {
        time: 25,
        challengePrompt:
          "If a = 3 and b = 4, find the hypotenuse c.",
        expectedAnswer: "5",
      },
    ],
    graphType: "triangle",
  },
  {
    id: "area-of-circle",
    name: "Area of a Circle",
    category: "Geometry",
    latex: "A = \\pi r^2",
    description:
      "The area enclosed by a circle with radius r. Pi (π) is approximately 3.14159.",
    difficulty: 1,
    accentColor: CATEGORY_COLORS.Geometry,
    icon: <Circle size={20} />,
    xpReward: 80,
    timestamps: [
      {
        time: 15,
        challengePrompt: "Find the area of a circle with radius 7 cm.",
        expectedAnswer: "49π ≈ 153.94 cm²",
      },
    ],
    graphType: "circle",
  },
  {
    id: "surface-area-cylinder",
    name: "Surface Area of a Cylinder",
    category: "Geometry",
    latex: "SA = 2\\pi r(r + h)",
    description:
      "Total surface area of a cylinder with radius r and height h, including both circular ends.",
    difficulty: 3,
    accentColor: CATEGORY_COLORS.Geometry,
    icon: <Cylinder size={20} />,
    xpReward: 150,
    timestamps: [
      {
        time: 40,
        challengePrompt:
          "Find the surface area of a cylinder with r = 3cm and h = 5cm.",
        expectedAnswer: "48π ≈ 150.80 cm²",
      },
    ],
    graphType: "none",
  },

  // ─── TRIGONOMETRY ────────────────────────────────────
  {
    id: "sine-rule",
    name: "Sine Rule",
    category: "Trigonometry",
    latex: "\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C}",
    description:
      "Relates the sides of any triangle to the sines of its opposite angles. Used when you know two angles and a side.",
    difficulty: 4,
    accentColor: CATEGORY_COLORS.Trigonometry,
    icon: <Triangle size={20} />,
    xpReward: 200,
    timestamps: [
      {
        time: 35,
        challengePrompt:
          "In triangle ABC, a = 8, A = 30°, B = 45°. Find side b.",
        expectedAnswer: "b ≈ 11.31",
      },
    ],
    graphType: "triangle",
  },
  {
    id: "cosine-rule",
    name: "Cosine Rule",
    category: "Trigonometry",
    latex: "c^2 = a^2 + b^2 - 2ab\\cos C",
    description:
      "Generalizes the Pythagorean theorem for non-right triangles. Finds a side when two sides and the included angle are known.",
    difficulty: 4,
    accentColor: CATEGORY_COLORS.Trigonometry,
    icon: <Triangle size={20} />,
    xpReward: 200,
    timestamps: [
      {
        time: 45,
        challengePrompt:
          "Find side c if a = 5, b = 7, and C = 60°.",
        expectedAnswer: "c ≈ 6.24",
      },
    ],
    graphType: "triangle",
  },
  {
    id: "soh-cah-toa",
    name: "SOH CAH TOA",
    category: "Trigonometry",
    latex: "\\sin\\theta = \\frac{O}{H}, \\quad \\cos\\theta = \\frac{A}{H}, \\quad \\tan\\theta = \\frac{O}{A}",
    description:
      "The three basic trigonometric ratios: Sine = Opposite/Hypotenuse, Cosine = Adjacent/Hypotenuse, Tangent = Opposite/Adjacent.",
    difficulty: 2,
    accentColor: CATEGORY_COLORS.Trigonometry,
    icon: <Ratio size={20} />,
    xpReward: 100,
    timestamps: [
      {
        time: 20,
        challengePrompt:
          "In a right triangle with opposite = 3 and hypotenuse = 5, find sin(θ).",
        expectedAnswer: "0.6",
      },
    ],
    graphType: "triangle",
  },

  // ─── STATISTICS ──────────────────────────────────────
  {
    id: "mean-median-mode",
    name: "Mean, Median & Mode",
    category: "Statistics",
    latex: "\\bar{x} = \\frac{\\sum_{i=1}^{n} x_i}{n}",
    description:
      "Mean is the average. Median is the middle value when sorted. Mode is the most frequent value.",
    difficulty: 1,
    accentColor: CATEGORY_COLORS.Statistics,
    icon: <ChartBar size={20} />,
    xpReward: 80,
    timestamps: [
      {
        time: 20,
        challengePrompt:
          "Find the mean, median, and mode of: 3, 7, 7, 2, 9.",
        expectedAnswer: "Mean = 5.6, Median = 7, Mode = 7",
      },
    ],
    graphType: "bar",
  },

  // ─── PHYSICS / MATH CROSSOVER ────────────────────────
  {
    id: "speed-distance-time",
    name: "Speed, Distance & Time",
    category: "Physics",
    latex: "s = \\frac{d}{t}, \\quad d = s \\times t, \\quad t = \\frac{d}{s}",
    description:
      "The fundamental relationship between speed, distance, and time. Speed equals distance divided by time.",
    difficulty: 1,
    accentColor: CATEGORY_COLORS.Physics,
    icon: <Rocket size={20} />,
    xpReward: 80,
    timestamps: [
      {
        time: 15,
        challengePrompt:
          "A car travels 150 km in 3 hours. What is its average speed?",
        expectedAnswer: "50 km/h",
      },
    ],
    graphType: "line",
  },
];

/** Helper to get formulas by category */
export function getFormulasByCategory(category: FormulaCategory): Formula[] {
  return formulas.filter((f) => f.category === category);
}

/** Helper to get a single formula by ID */
export function getFormulaById(id: string): Formula | undefined {
  return formulas.find((f) => f.id === id);
}

/** All unique categories */
export const categories: FormulaCategory[] = [
  "Algebra",
  "Geometry",
  "Trigonometry",
  "Statistics",
  "Physics",
];
