"use client";

import { motion } from "framer-motion";

const SPARK_ANGLES = [0, 35, 72, 115, 155, 195, 235, 280, 320];

export interface ElectricalParticlesProps {
  active: boolean;
  target: { x: number; y: number } | null;
}

export function ElectricalParticles({ active, target }: ElectricalParticlesProps) {
  if (!active || !target) return null;

  return (
    <div
      aria-hidden="true"
      style={{ left: target.x, top: target.y }}
      className="pointer-events-none fixed z-[77] -translate-x-1/2 -translate-y-1/2"
    >
      {SPARK_ANGLES.map((deg, idx) => {
        const rad = (deg * Math.PI) / 180;
        const dist = 62 + (idx % 3) * 28;
        const dx = Math.cos(rad) * dist;
        const dy = Math.sin(rad) * dist;

        return (
          <motion.span
            key={deg}
            initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
            animate={{ x: dx, y: dy, opacity: 0, scale: 0.3 }}
            transition={{
              duration: 0.45 + (idx % 3) * 0.08,
              ease: "easeOut",
            }}
            style={{ rotate: deg }}
            className="absolute block h-1 w-5 rounded-full bg-gradient-to-r from-white via-[#7DD3FC] to-[#4B69F0] shadow-[0_0_8px_rgba(125,211,252,0.9)]"
          />
        );
      })}
    </div>
  );
}
