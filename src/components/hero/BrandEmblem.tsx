"use client";

import { motion } from "framer-motion";
import { BrandMark, type BrandMarkSize } from "@/components/ui/BrandMark";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SPRING_PLAYFUL } from "@/lib/motion";

export interface BrandEmblemProps {
  size?: BrandMarkSize;
  burstKey?: number;
  className?: string;
}

export function BrandEmblem({
  size = "md",
  burstKey = 0,
  className = "",
}: BrandEmblemProps) {
  const reducedMotion = useReducedMotion();

  return (
    <span className={`relative inline-flex items-center justify-center ${className}`}>
      {/* Circular energy formation rings triggered on every click */}
      {burstKey > 0 && !reducedMotion && (
        <span key={burstKey} aria-hidden="true" className="pointer-events-none absolute inset-0">
          <motion.span
            initial={{ scale: 0.65, opacity: 0.95, rotate: 0 }}
            animate={{ scale: 2.1, opacity: 0, rotate: 180 }}
            transition={{ duration: 0.72, ease: "easeOut" }}
            className="absolute inset-0 rounded-full border-2 border-dashed border-[var(--accent-cobalt)]"
          />
          <motion.span
            initial={{ scale: 0.8, opacity: 0.85 }}
            animate={{ scale: 1.75, opacity: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: "easeOut" }}
            className="absolute inset-0 rounded-full border-2 border-[var(--accent-orange)]"
          />
        </span>
      )}

      <motion.span
        key={`emblem-spin-${burstKey}`}
        initial={burstKey > 0 && !reducedMotion ? { rotate: 0, scale: 1 } : false}
        animate={
          burstKey > 0 && !reducedMotion
            ? { rotate: [0, 360], scale: [1, 1.24, 1] }
            : undefined
        }
        transition={SPRING_PLAYFUL}
        className="inline-flex"
      >
        <BrandMark size={size} variant="dark" />
      </motion.span>
    </span>
  );
}
