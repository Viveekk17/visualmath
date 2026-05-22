"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Formula,
  CATEGORY_COLORS,
  type FormulaCategory,
} from "@/lib/formulas";

interface MathWidgetProps {
  formula: Formula;
}

/**
 * Interactive math widget using JSXGraph for graphing
 * and MathJax for formula rendering.
 */
export default function MathWidget({ formula }: MathWidgetProps) {
  const graphRef = useRef<HTMLDivElement>(null);
  const boardRef = useRef<any>(null);
  const [params, setParams] = useState<Record<string, number>>({});
  const [jsxLoaded, setJsxLoaded] = useState(false);
  const color = CATEGORY_COLORS[formula.category as FormulaCategory];

  // Initialize parameters based on formula type
  useEffect(() => {
    const defaults: Record<string, Record<string, number>> = {
      "quadratic-formula": { a: 1, b: -3, c: 2 },
      "linear-equation": { m: 2, c: 1 },
      "pythagorean-theorem": { a: 3, b: 4 },
      "area-of-circle": { r: 5 },
      "surface-area-cylinder": { r: 3, h: 5 },
      "sine-rule": { angle: 45 },
      "cosine-rule": { a: 5, b: 7, C: 60 },
      "soh-cah-toa": { angle: 30 },
      "mean-median-mode": { values: 0 },
      "speed-distance-time": { speed: 50, time: 3 },
    };
    setParams(defaults[formula.id] || {});
  }, [formula.id]);

  // Load JSXGraph and create board
  useEffect(() => {
    if (typeof window === "undefined") return;

    // Dynamically load JSXGraph CSS
    if (!document.getElementById("jsxgraph-css")) {
      const link = document.createElement("link");
      link.id = "jsxgraph-css";
      link.rel = "stylesheet";
      link.href =
        "https://cdn.jsdelivr.net/npm/jsxgraph/distrib/jsxgraph.css";
      document.head.appendChild(link);
    }

    // Dynamically load JSXGraph JS
    if (!(window as any).JXG) {
      const script = document.createElement("script");
      script.src =
        "https://cdn.jsdelivr.net/npm/jsxgraph/distrib/jsxgraphcore.js";
      script.onload = () => setJsxLoaded(true);
      document.head.appendChild(script);
    } else {
      setJsxLoaded(true);
    }
  }, []);

  // Create graph when JSXGraph is loaded
  useEffect(() => {
    if (!jsxLoaded || !graphRef.current) return;
    const JXG = (window as any).JXG;
    if (!JXG) return;

    // Destroy previous board
    if (boardRef.current) {
      try {
        JXG.JSXGraph.freeBoard(boardRef.current);
      } catch {}
    }

    const board = JXG.JSXGraph.initBoard(graphRef.current, {
      boundingbox: [-8, 8, 8, -8],
      axis: true,
      grid: true,
      showNavigation: false,
      showCopyright: false,
      keepAspectRatio: true,
      defaultAxes: {
        x: { strokeColor: "#444", highlightStrokeColor: "#666" },
        y: { strokeColor: "#444", highlightStrokeColor: "#666" },
      },
    });

    // Style axis
    board.defaultAxes.x.setAttribute({ strokeColor: "#555" });
    board.defaultAxes.y.setAttribute({ strokeColor: "#555" });

    boardRef.current = board;

    // Draw based on formula type
    drawGraph(board, formula.id, params, color, JXG);

    return () => {
      if (boardRef.current) {
        try {
          JXG.JSXGraph.freeBoard(boardRef.current);
        } catch {}
        boardRef.current = null;
      }
    };
  }, [jsxLoaded, formula.id, params, color]);

  // Re-typeset MathJax
  useEffect(() => {
    if (typeof window !== "undefined" && (window as any).MathJax) {
      setTimeout(() => {
        (window as any).MathJax.typesetPromise?.();
      }, 200);
    }
  }, [formula.id, params]);

  const updateParam = (key: string, value: number) => {
    setParams((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Formula display */}
      <div
        className="rounded-2xl border p-5"
        style={{
          borderColor: `${color}20`,
          backgroundColor: `${color}06`,
        }}
      >
        <div className="flex items-center gap-3 mb-3">
          <span className="text-2xl">{formula.icon}</span>
          <h3
            className="text-lg font-bold font-[family-name:var(--font-poppins)]"
            style={{ color }}
          >
            {formula.name}
          </h3>
        </div>
        <div
          className="text-center text-lg py-2 text-text-primary"
          dangerouslySetInnerHTML={{
            __html: `\\[${formula.latex}\\]`,
          }}
        />
      </div>

      {/* Interactive Graph */}
      <div className="rounded-2xl border border-surface-border bg-surface overflow-hidden">
        <div
          ref={graphRef}
          id={`jsxgraph-${formula.id}`}
          className="w-full"
          style={{ height: "320px", background: "#0a0a0a" }}
        />
      </div>

      {/* Parameter sliders */}
      {Object.keys(params).length > 0 && (
        <div className="rounded-2xl border border-surface-border bg-surface/50 p-5">
          <h4 className="text-sm font-semibold text-text-secondary mb-4">
            Adjust Parameters
          </h4>
          <div className="flex flex-col gap-4">
            {Object.entries(params).map(([key, value]) => (
              <div key={key} className="flex items-center gap-4">
                <label className="w-12 text-sm font-mono text-text-muted">
                  {key}
                </label>
                <input
                  type="range"
                  min={key === "angle" || key === "C" ? 0 : -10}
                  max={key === "angle" || key === "C" ? 180 : 10}
                  step={0.5}
                  value={value}
                  onChange={(e) => updateParam(key, parseFloat(e.target.value))}
                  className="flex-1 h-1.5 rounded-full appearance-none cursor-pointer"
                  style={{
                    background: `linear-gradient(to right, ${color} 0%, ${color} ${
                      ((value - (key === "angle" || key === "C" ? 0 : -10)) /
                        (key === "angle" || key === "C" ? 180 : 20)) *
                      100
                    }%, #27272a ${
                      ((value - (key === "angle" || key === "C" ? 0 : -10)) /
                        (key === "angle" || key === "C" ? 180 : 20)) *
                      100
                    }%, #27272a 100%)`,
                  }}
                />
                <span
                  className="w-14 text-right text-sm font-mono font-medium"
                  style={{ color }}
                >
                  {value}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Description */}
      <div className="rounded-2xl border border-surface-border bg-surface/30 p-5">
        <p className="text-sm text-text-secondary leading-relaxed">
          {formula.description}
        </p>
      </div>
    </div>
  );
}

// ─── Graph Drawing Functions ────────────────────────────

function drawGraph(
  board: any,
  formulaId: string,
  params: Record<string, number>,
  color: string,
  JXG: any
) {
  switch (formulaId) {
    case "quadratic-formula": {
      const { a = 1, b = -3, c = 2 } = params;
      board.create(
        "functiongraph",
        [(x: number) => a * x * x + b * x + c],
        {
          strokeColor: color,
          strokeWidth: 2,
          highlightStrokeColor: color,
        }
      );
      // Plot roots
      const disc = b * b - 4 * a * c;
      if (disc >= 0 && a !== 0) {
        const x1 = (-b + Math.sqrt(disc)) / (2 * a);
        const x2 = (-b - Math.sqrt(disc)) / (2 * a);
        board.create("point", [x1, 0], {
          strokeColor: "#EC4899",
          fillColor: "#EC4899",
          size: 4,
          name: `x₁=${x1.toFixed(1)}`,
        });
        if (disc > 0) {
          board.create("point", [x2, 0], {
            strokeColor: "#EC4899",
            fillColor: "#EC4899",
            size: 4,
            name: `x₂=${x2.toFixed(1)}`,
          });
        }
      }
      break;
    }

    case "linear-equation": {
      const { m = 2, c = 1 } = params;
      board.create("functiongraph", [(x: number) => m * x + c], {
        strokeColor: color,
        strokeWidth: 2,
      });
      board.create("point", [0, c], {
        strokeColor: "#EC4899",
        fillColor: "#EC4899",
        size: 4,
        name: `c=${c}`,
      });
      break;
    }

    case "pythagorean-theorem": {
      const { a = 3, b = 4 } = params;
      const c = Math.sqrt(a * a + b * b);
      board.create("polygon", [[0, 0], [a, 0], [0, b]], {
        borders: {
          strokeColor: color,
          strokeWidth: 2,
        },
        fillColor: `${color}15`,
        hasInnerPoints: false,
      });
      board.create("text", [a / 2, -0.5, `a=${a}`], { fontSize: 14, color });
      board.create("text", [-0.7, b / 2, `b=${b}`], { fontSize: 14, color });
      board.create("text", [a / 2 + 0.3, b / 2 + 0.3, `c=${c.toFixed(2)}`], {
        fontSize: 14,
        color: "#EC4899",
      });
      break;
    }

    case "area-of-circle": {
      const { r = 5 } = params;
      board.create("circle", [[0, 0], [r, 0]], {
        strokeColor: color,
        strokeWidth: 2,
        fillColor: `${color}10`,
      });
      board.create("segment", [[0, 0], [r, 0]], {
        strokeColor: "#EC4899",
        strokeWidth: 2,
      });
      board.create("text", [r / 2, -0.5, `r=${r}`], {
        fontSize: 14,
        color: "#EC4899",
      });
      const area = Math.PI * r * r;
      board.create("text", [0, -r - 1, `A = ${area.toFixed(2)}`], {
        fontSize: 14,
        color,
        anchorX: "middle",
      });
      break;
    }

    case "soh-cah-toa":
    case "sine-rule":
    case "cosine-rule": {
      const angle = (params.angle || params.C || 45) * (Math.PI / 180);
      const len = 5;
      board.create(
        "polygon",
        [
          [0, 0],
          [len, 0],
          [len * Math.cos(angle), len * Math.sin(angle)],
        ],
        {
          borders: { strokeColor: color, strokeWidth: 2 },
          fillColor: `${color}10`,
          hasInnerPoints: false,
        }
      );
      board.create("angle", [[len, 0], [0, 0], [len * Math.cos(angle), len * Math.sin(angle)]], {
        radius: 1,
        fillColor: `${color}30`,
        strokeColor: color,
        name: `${(params.angle || params.C || 45)}°`,
      });
      break;
    }

    case "speed-distance-time": {
      const { speed = 50, time: t = 3 } = params;
      board.create(
        "functiongraph",
        [(x: number) => speed * x],
        {
          strokeColor: color,
          strokeWidth: 2,
        }
      );
      board.create("point", [t, speed * t], {
        strokeColor: "#EC4899",
        fillColor: "#EC4899",
        size: 4,
        name: `d=${(speed * t).toFixed(0)}`,
      });
      break;
    }

    case "mean-median-mode": {
      const data = [3, 7, 7, 2, 9];
      data.forEach((val, i) => {
        board.create(
          "polygon",
          [
            [i * 1.5 - 3, 0],
            [i * 1.5 - 3 + 1, 0],
            [i * 1.5 - 3 + 1, val],
            [i * 1.5 - 3, val],
          ],
          {
            borders: { strokeColor: color, strokeWidth: 1 },
            fillColor: `${color}40`,
            hasInnerPoints: false,
          }
        );
        board.create("text", [i * 1.5 - 3 + 0.5, -0.6, `${val}`], {
          fontSize: 12,
          color: "#a1a1aa",
          anchorX: "middle",
        });
      });
      const mean = data.reduce((a, b) => a + b, 0) / data.length;
      board.create("line", [[0, mean], [1, mean]], {
        strokeColor: "#EC4899",
        strokeWidth: 1,
        dash: 2,
        straightFirst: true,
        straightLast: true,
      });
      board.create("text", [5, mean, `mean=${mean.toFixed(1)}`], {
        fontSize: 12,
        color: "#EC4899",
      });
      break;
    }

    default: {
      // Fallback: draw a simple sine curve
      board.create("functiongraph", [(x: number) => Math.sin(x)], {
        strokeColor: color,
        strokeWidth: 2,
      });
      break;
    }
  }
}
