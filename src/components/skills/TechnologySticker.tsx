"use client";

import { motion } from "framer-motion";
import type { Technology } from "@/data/skills";
import { TechIcon } from "@/components/skills/TechIcon";
import { SPRING_PLAYFUL } from "@/lib/motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export interface TechnologyStickerProps {
  tech: Technology;
  isSelected: boolean;
  onSelect: (tech: Technology) => void;
  delay?: number;
}

export function TechnologySticker({
  tech,
  isSelected,
  onSelect,
  delay = 0,
}: TechnologyStickerProps) {
  const reducedMotion = useReducedMotion();
  const rot = tech.wallRotation ?? 0;

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(tech)}
      onFocus={() => onSelect(tech)}
      aria-pressed={isSelected}
      aria-label={`${tech.name}: ${tech.description}`}
      style={{ rotate: rot }}
      initial={reducedMotion ? false : { opacity: 0, scale: 0.9 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={
        reducedMotion
          ? { duration: 0 }
          : { ...SPRING_PLAYFUL, delay }
      }
      whileHover={
        reducedMotion
          ? undefined
          : {
              scale: 1.07,
              rotate: 0,
              y: -4,
              transition: SPRING_PLAYFUL,
            }
      }
      className={`group relative flex flex-col items-center gap-2 rounded-[var(--radius-md)] border p-3.5 text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)] sm:p-4 ${
        isSelected
          ? "border-[var(--accent-cobalt)] bg-[var(--bg-paper)] shadow-[var(--shadow-lifted)]"
          : "border-[var(--border-hairline)] bg-[var(--bg-paper)]/95 shadow-[var(--shadow-paper)] hover:border-[var(--border-strong)]"
      }`}
    >
      <div className="flex h-12 w-12 items-center justify-center sm:h-14 sm:w-14">
        <TechIcon stickerId={tech.stickerId} iconKey={tech.iconKey} size={52} />
      </div>
      <span className="font-display text-xs font-bold tracking-tight text-[var(--text-charcoal)] sm:text-sm">
        {tech.name}
      </span>
      <span
        className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.06em] ${
          tech.usage === "used"
            ? "bg-[var(--accent-sage)]/30 text-[var(--text-charcoal)]"
            : tech.usage === "learning"
              ? "bg-[var(--accent-yellow)]/70 text-[var(--text-charcoal)]"
              : "bg-[var(--accent-pink)]/50 text-[var(--text-charcoal)]"
        }`}
      >
        {tech.usage === "used"
          ? "Used"
          : tech.usage === "learning"
            ? "Learning"
            : "Exploring"}
      </span>
    </motion.button>
  );
}
