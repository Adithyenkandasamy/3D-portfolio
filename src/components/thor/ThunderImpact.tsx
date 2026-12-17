"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";

export interface ThunderImpactProps {
  active: boolean;
  target: { x: number; y: number } | null;
}

export function ThunderImpact({ active, target }: ThunderImpactProps) {
  useEffect(() => {
    if (!active) return;
    const body = document.body;
    body.animate(
      [
        { transform: "translate3d(0, 0, 0)" },
        { transform: "translate3d(-5px, 4px, 0)" },
        { transform: "translate3d(5px, -4px, 0)" },
        { transform: "translate3d(-3px, 2px, 0)" },
        { transform: "translate3d(2px, -2px, 0)" },
        { transform: "translate3d(0, 0, 0)" },
      ],
      { duration: 320, easing: "ease-out" }
    );
  }, [active]);

  if (!active || !target) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[75]">
      {/* Brief atmospheric viewport illumination */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.36, 0.08, 0.24, 0] }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="absolute inset-0 bg-[radial-gradient(circle_at_75%_40%,rgba(255,255,255,0.9),rgba(130,160,255,0.35)_45%,transparent_80%)]"
      />

      {/* Concentrated white-blue impact flare at Mjolnir */}
      <motion.div
        initial={{ scale: 0.2, opacity: 0 }}
        animate={{ scale: [0.3, 1.45, 0.9], opacity: [0, 1, 0] }}
        transition={{ duration: 0.48, ease: "easeOut" }}
        style={{
          left: target.x,
          top: target.y,
        }}
        className="absolute h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,1)_0%,rgba(125,211,252,0.8)_32%,rgba(75,105,240,0)_72%)]"
      />
    </div>
  );
}
