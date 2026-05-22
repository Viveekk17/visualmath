"use client";

import MathParticles from "./MathParticles";
import GeometricConstruction from "./GeometricConstruction";

export default function GlobalBackground() {
  return (
    <div className="fixed inset-0 z-[-1] pointer-events-none overflow-hidden">
      {/* Math coordinate grid */}
      <div className="absolute inset-0 math-grid-bg" />

      {/* Floating math symbols */}
      <MathParticles density={40} />

      {/* Subtle warm radial fills */}
      <div className="absolute top-1/3 left-[15%] h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-indigo/[0.04] blur-[150px]" />
      <div className="absolute bottom-1/4 right-[15%] h-[500px] w-[500px] translate-x-1/4 translate-y-1/4 rounded-full bg-accent-gold/[0.04] blur-[130px]" />

      {/* Geometric construction (left side decorative) */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[400px] h-[400px] hidden lg:block opacity-70">
        <GeometricConstruction />
      </div>

      {/* Geometric construction (right side, mirrored) */}
      <div 
        className="absolute right-0 top-1/2 -translate-y-1/2 w-[400px] h-[400px] hidden lg:block opacity-70" 
        style={{ transform: "translateY(-50%) scaleX(-1)" }}
      >
        <GeometricConstruction />
      </div>
    </div>
  );
}
