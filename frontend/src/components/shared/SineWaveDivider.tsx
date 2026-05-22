"use client";

import { useEffect, useRef } from "react";

/**
 * Animated sine wave rendered as SVG path.
 * Acts as a math-themed section divider.
 */
interface SineWaveDividerProps {
  color?: string;
  amplitude?: number;
  frequency?: number;
  speed?: number;
  strokeWidth?: number;
  className?: string;
}

export default function SineWaveDivider({
  color = "rgba(129, 140, 248, 0.15)",
  amplitude = 20,
  frequency = 0.02,
  speed = 0.03,
  strokeWidth = 1.5,
  className = "",
}: SineWaveDividerProps) {
  const pathRef = useRef<SVGPathElement>(null);
  const frameRef = useRef<number>(0);
  const phaseRef = useRef(0);

  useEffect(() => {
    const animate = () => {
      phaseRef.current += speed;
      const path = pathRef.current;
      if (!path) return;

      const width = path.ownerSVGElement?.clientWidth || 1200;
      let d = `M 0 ${amplitude + 5}`;

      for (let x = 0; x <= width; x += 2) {
        const y =
          amplitude + 5 + Math.sin(x * frequency + phaseRef.current) * amplitude;
        d += ` L ${x} ${y}`;
      }

      path.setAttribute("d", d);
      frameRef.current = requestAnimationFrame(animate);
    };

    animate();
    return () => cancelAnimationFrame(frameRef.current);
  }, [amplitude, frequency, speed]);

  return (
    <div className={`w-full overflow-hidden ${className}`}>
      <svg
        viewBox={`0 0 1200 ${amplitude * 2 + 10}`}
        preserveAspectRatio="none"
        className="w-full"
        style={{ height: amplitude * 2 + 10 }}
      >
        <path
          ref={pathRef}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
