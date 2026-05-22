"use client";

import { useEffect, useRef } from "react";

/**
 * Floating mathematical symbols rendered on a canvas.
 * Symbols drift upward with gentle sine-wave horizontal motion,
 * creating a subtle "chalkboard" atmosphere.
 */

const MATH_SYMBOLS = [
  "∫", "∑", "π", "√", "∞", "θ", "Δ", "±", "≡", "∂",
  "∇", "λ", "α", "β", "φ", "ω", "σ", "μ", "ε", "≈",
  "→", "⊂", "∈", "∀", "∃", "ℝ", "ℤ", "⊕", "⊗", "⟨⟩",
  "x²", "dy/dx", "sin", "cos", "tan", "log", "lim",
  "f(x)", "Σn", "∮", "≤", "≥", "⊥", "∠", "△",
];

interface Particle {
  x: number;
  y: number;
  symbol: string;
  size: number;
  opacity: number;
  speed: number;
  sineAmp: number;
  sineFreq: number;
  phase: number;
  rotation: number;
  rotSpeed: number;
}

interface MathParticlesProps {
  density?: number;
  className?: string;
}

export default function MathParticles({
  density = 35,
  className = "",
}: MathParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animFrameRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };

    resize();
    window.addEventListener("resize", resize);

    // Initialize particles
    const createParticle = (startFromBottom = false): Particle => ({
      x: Math.random() * canvas.offsetWidth,
      y: startFromBottom
        ? canvas.offsetHeight + Math.random() * 100
        : Math.random() * canvas.offsetHeight,
      symbol: MATH_SYMBOLS[Math.floor(Math.random() * MATH_SYMBOLS.length)],
      size: 10 + Math.random() * 16,
      opacity: 0.02 + Math.random() * 0.06,
      speed: 0.15 + Math.random() * 0.4,
      sineAmp: 5 + Math.random() * 20,
      sineFreq: 0.002 + Math.random() * 0.005,
      phase: Math.random() * Math.PI * 2,
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.003,
    });

    particlesRef.current = Array.from({ length: density }, () =>
      createParticle(false)
    );

    let time = 0;
    let rgbStr = "255, 255, 255";

    const animate = () => {
      ctx.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);
      time += 1;

      // Update color periodically to avoid heavy DOM reads every frame
      if (time % 30 === 1) {
        rgbStr = getComputedStyle(document.body).getPropertyValue('--particle-rgb').trim() || "255, 255, 255";
      }

      particlesRef.current.forEach((p, i) => {
        // Update position
        p.y -= p.speed;
        p.rotation += p.rotSpeed;
        const xOffset = Math.sin(time * p.sineFreq + p.phase) * p.sineAmp;

        // Reset when off screen
        if (p.y < -50) {
          particlesRef.current[i] = createParticle(true);
          return;
        }

        // Draw
        ctx.save();
        ctx.translate(p.x + xOffset, p.y);
        ctx.rotate(p.rotation);
        ctx.font = `${p.size}px "Inter", system-ui, monospace`;
        ctx.fillStyle = `rgba(${rgbStr}, ${p.opacity})`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(p.symbol, 0, 0);
        ctx.restore();
      });

      animFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animFrameRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      style={{ opacity: 1 }}
    />
  );
}
