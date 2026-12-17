"use client";

import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { Sticker } from "@/components/stickers/Sticker";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SPRING_PLAYFUL } from "@/lib/motion";

export interface MjolnirButtonProps {
  visible: boolean;
  onClick: () => void;
}

export function MjolnirButton({ visible, onClick }: MjolnirButtonProps) {
  const reducedMotion = useReducedMotion();

  if (!visible) return null;

  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label="Return to top with Thor"
      title="Return to top with Thor"
      initial={reducedMotion ? false : { opacity: 0, y: 20, scale: 0.85 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={reducedMotion ? undefined : { opacity: 0, y: 16, scale: 0.85 }}
      transition={SPRING_PLAYFUL}
      whileHover={
        reducedMotion
          ? undefined
          : {
              y: -5,
              rotate: -8,
              scale: 1.07,
              boxShadow: "0 0 22px rgba(75, 105, 240, 0.45), 0 12px 24px rgba(32, 32, 32, 0.16)",
            }
      }
      whileTap={reducedMotion ? undefined : { scale: 0.94 }}
      style={{ bottom: "max(5.5rem, calc(env(safe-area-inset-bottom) + 4.5rem))" }}
      className="fixed right-4 z-40 inline-flex items-center gap-2 rounded-full border-2 border-[var(--bg-paper)] bg-[var(--bg-paper)] py-1.5 pl-2 pr-3.5 shadow-[var(--shadow-lifted)] transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)] sm:right-6"
    >
      <motion.span
        animate={
          reducedMotion
            ? undefined
            : { y: [0, -2.5, 0] }
        }
        transition={
          reducedMotion
            ? undefined
            : { duration: 2.8, repeat: Infinity, ease: "easeInOut" }
        }
        className="inline-flex"
      >
        <Sticker
          id="thor-hammer"
          width={38}
          rotation={-12}
          decorative
          interactive={false}
        />
      </motion.span>
      <span className="inline-flex items-center gap-1 font-display text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--text-charcoal)]">
        <span>Top</span>
        <ArrowUp className="h-3.5 w-3.5 text-[var(--accent-cobalt)]" aria-hidden="true" />
      </span>
    </motion.button>
  );
}
