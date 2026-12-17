"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SPRING_PLAYFUL } from "@/lib/motion";

export interface EditorialButtonProps {
  children: React.ReactNode;
  href: string;
  variant?: "primary" | "secondary";
  className?: string;
}

export function EditorialButton({
  children,
  href,
  variant = "primary",
  className = "",
}: EditorialButtonProps) {
  const reducedMotion = useReducedMotion();

  const baseStyles =
    "group relative inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.1em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-cream)]";

  const variantStyles =
    variant === "primary"
      ? "bg-[var(--text-charcoal)] text-[var(--bg-paper)] hover:bg-[var(--accent-cobalt)] shadow-[var(--shadow-paper)]"
      : "border border-[var(--border-strong)] bg-[var(--bg-paper)] text-[var(--text-charcoal)] hover:border-[var(--text-charcoal)] hover:bg-[var(--accent-yellow)]";

  return (
    <motion.div
      className="inline-block"
      whileHover={reducedMotion ? undefined : { y: -2, transition: SPRING_PLAYFUL }}
      whileTap={reducedMotion ? undefined : { scale: 0.98 }}
    >
      <Link href={href} className={`${baseStyles} ${variantStyles} ${className}`}>
        {children}
      </Link>
    </motion.div>
  );
}
