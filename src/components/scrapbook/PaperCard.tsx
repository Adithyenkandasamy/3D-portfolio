"use client";

import { motion } from "framer-motion";
import { EDITORIAL_REVEAL } from "@/lib/motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { Sticker } from "@/components/stickers/Sticker";

export interface PaperCardProps {
  children: React.ReactNode;
  variant?: "paper" | "cream";
  rotation?: number;
  withTape?: boolean;
  animationDelay?: number;
  className?: string;
}

export function PaperCard({
  children,
  variant = "paper",
  rotation = 0,
  withTape = false,
  animationDelay = 0,
  className = "",
}: PaperCardProps) {
  const reducedMotion = useReducedMotion();
  const bgClass =
    variant === "paper"
      ? "bg-[var(--bg-paper)]"
      : "bg-[var(--bg-cream)]";

  return (
    <motion.article
      className={`relative rounded-[var(--radius-md)] border border-[var(--border-hairline)] p-6 shadow-[var(--shadow-paper)] ${bgClass} ${className}`}
      style={{ rotate: rotation }}
      variants={reducedMotion ? undefined : EDITORIAL_REVEAL}
      initial={reducedMotion ? false : "hidden"}
      whileInView={reducedMotion ? undefined : "visible"}
      viewport={{ once: true, amount: 0.15 }}
      custom={animationDelay}
    >
      {withTape && (
        <div className="pointer-events-none absolute -top-5 left-1/2 -translate-x-1/2">
          <Sticker
            id="adhesive-tape"
            width={110}
            rotation={-2}
            decorative
            interactive={false}
          />
        </div>
      )}
      {children}
    </motion.article>
  );
}
