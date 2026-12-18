"use client";

import { motion } from "framer-motion";
import { EDITORIAL_REVEAL, SPRING_PLAYFUL } from "@/lib/motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export type NoteTone = "beige" | "yellow" | "pink" | "blue";

const TONE_CLASSES: Record<NoteTone, string> = {
  beige: "bg-[#EAE0CE] text-[var(--text-charcoal)]",
  yellow: "bg-[#F5DB79] text-[var(--text-charcoal)]",
  pink: "bg-[#EBAFC1] text-[var(--text-charcoal)]",
  blue: "bg-[#D9E1FC] text-[var(--text-charcoal)]",
};

export interface ScrapbookNoteProps {
  children: React.ReactNode;
  tone?: NoteTone;
  rotation?: number;
  animationDelay?: number;
  className?: string;
}

export function ScrapbookNote({
  children,
  tone = "yellow",
  rotation = 1.5,
  animationDelay = 0,
  className = "",
}: ScrapbookNoteProps) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.aside
      className={`relative rounded-[var(--radius-sm)] border border-[var(--border-hairline)] p-5 shadow-[var(--shadow-paper)] ${TONE_CLASSES[tone]} ${className}`}
      style={{ rotate: rotation }}
      variants={reducedMotion ? undefined : EDITORIAL_REVEAL}
      initial={reducedMotion ? false : "hidden"}
      whileInView={reducedMotion ? undefined : "visible"}
      viewport={{ once: true, amount: 0.2 }}
      custom={animationDelay}
      whileHover={
        reducedMotion
          ? undefined
          : {
              rotate: rotation > 0 ? rotation + 1.5 : rotation - 1.5,
              y: -3,
              transition: SPRING_PLAYFUL,
            }
      }
    >
      {children}
    </motion.aside>
  );
}
