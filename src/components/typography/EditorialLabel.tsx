import type { ReactNode } from "react";

export type LabelAccent =
  | "neutral"
  | "cobalt"
  | "orange"
  | "yellow"
  | "pink"
  | "coral"
  | "sage";

const ACCENT_MAP: Record<LabelAccent, string> = {
  neutral: "bg-[var(--bg-paper)] text-[var(--text-charcoal)] border-[var(--border-strong)]",
  cobalt: "bg-[var(--accent-cobalt)] text-[#FFFDF8] border-transparent",
  orange: "bg-[var(--accent-orange)] text-[var(--text-charcoal)] border-transparent",
  yellow: "bg-[var(--accent-yellow)] text-[var(--text-charcoal)] border-transparent",
  pink: "bg-[var(--accent-pink)] text-[var(--text-charcoal)] border-transparent",
  coral: "bg-[var(--accent-coral)] text-[#FFFDF8] border-transparent",
  sage: "bg-[var(--accent-sage)] text-[var(--text-charcoal)] border-transparent",
};

export interface EditorialLabelProps {
  children: ReactNode;
  accent?: LabelAccent;
  className?: string;
}

export function EditorialLabel({
  children,
  accent = "neutral",
  className = "",
}: EditorialLabelProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.08em] ${ACCENT_MAP[accent]} ${className}`}
    >
      {children}
    </span>
  );
}
