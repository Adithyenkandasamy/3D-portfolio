"use client";

import { motion } from "framer-motion";
import { BrandMark, type BrandMarkSize } from "@/components/ui/BrandMark";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SPRING_PLAYFUL } from "@/lib/motion";

export interface BrandEmblemProps {
  size?: BrandMarkSize;
  active?: boolean;
  className?: string;
}

export function BrandEmblem({
  size = "md",
  active = false,
  className = "",
}: BrandEmblemProps) {
  const reducedMotion = useReducedMotion();

  return (
    <span className={`relative inline-flex items-center justify-center ${className}`}>
      {active && !reducedMotion && (
        <motion.span
          aria-hidden="true"
          initial={{ scale: 0.7, opacity: 0.85 }}
          animate={{ scale: 1.7, opacity: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="pointer-events-none absolute inset-0 rounded-full border-2 border-[var(--accent-cobalt)]"
        />
      )}
      <motion.span
        animate={
          active && !reducedMotion
            ? { rotate: [0, 360], scale: [1, 1.18, 1] }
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
