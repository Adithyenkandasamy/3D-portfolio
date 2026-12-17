"use client";

import { motion } from "framer-motion";
import { DecorativeArrow } from "@/components/scrapbook/DecorativeArrow";
import { EDITORIAL_REVEAL } from "@/lib/motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export interface AnimatedAnnotationProps {
  text: string;
  withArrow?: boolean;
  arrowVariant?: "straight" | "curved";
  arrowRotation?: number;
  delay?: number;
  className?: string;
}

export function AnimatedAnnotation({
  text,
  withArrow = false,
  arrowVariant = "curved",
  arrowRotation = 0,
  delay = 0.1,
  className = "",
}: AnimatedAnnotationProps) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      variants={reducedMotion ? undefined : EDITORIAL_REVEAL}
      initial={reducedMotion ? false : "hidden"}
      whileInView={reducedMotion ? undefined : "visible"}
      viewport={{ once: true, amount: 0.2 }}
      custom={delay}
      className={`inline-flex items-center gap-2 ${className}`}
    >
      {withArrow && (
        <DecorativeArrow
          variant={arrowVariant}
          width={48}
          rotation={arrowRotation}
        />
      )}
      <span className="font-handwritten text-xl text-[var(--text-secondary)] sm:text-2xl">
        {text}
      </span>
    </motion.div>
  );
}
