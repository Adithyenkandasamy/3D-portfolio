"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { TESTIMONIALS_HEADER, type Testimonial } from "@/data/testimonials";
import { Sticker } from "@/components/stickers/Sticker";
import { EditorialLabel } from "@/components/typography/EditorialLabel";
import { SPRING_PLAYFUL } from "@/lib/motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ""}${parts[parts.length - 1][0] ?? ""}`.toUpperCase();
}

export interface TestimonialCardProps {
  testimonial: Testimonial;
  isActive?: boolean;
}

export function TestimonialCard({
  testimonial,
  isActive = true,
}: TestimonialCardProps) {
  const reducedMotion = useReducedMotion();
  const initials = getInitials(testimonial.reviewerName);
  const rotation = testimonial.rotation ?? 0;

  return (
    <motion.article
      style={reducedMotion ? undefined : { rotate: rotation }}
      whileHover={
        reducedMotion
          ? undefined
          : {
              rotate: 0,
              y: -4,
              boxShadow: "var(--shadow-lifted)",
              transition: SPRING_PLAYFUL,
            }
      }
      className={`relative flex h-full flex-col justify-between gap-5 rounded-[var(--radius-md)] border bg-[var(--bg-paper)] p-6 shadow-[var(--shadow-paper)] transition-opacity duration-200 sm:p-7 ${
        isActive
          ? "border-[var(--border-strong)] opacity-100"
          : "border-[var(--border-hairline)] opacity-85"
      }`}
    >
      {/* Top Demo Banner + Decorative Sticker */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex flex-col gap-2">
          {testimonial.isDemo && (
            <span className="inline-flex w-fit items-center rounded-full border border-dashed border-[var(--accent-coral)] bg-[var(--bg-cream)] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.08em] text-[var(--accent-coral)]">
              {TESTIMONIALS_HEADER.demoBadge}
            </span>
          )}
          <EditorialLabel accent={testimonial.accent ?? "neutral"}>
            {testimonial.relationship}
          </EditorialLabel>
        </div>

        {testimonial.stickerId && (
          <div className="pointer-events-none shrink-0">
            <Sticker
              id={testimonial.stickerId}
              width={42}
              rotation={8}
              decorative
              interactive={false}
            />
          </div>
        )}
      </div>

      {/* Large Quotation Mark + Quote */}
      <div className="relative space-y-2">
        <span
          aria-hidden="true"
          className="font-display block text-5xl leading-none text-[var(--accent-cobalt)]/35 select-none"
        >
          “
        </span>
        <blockquote className="text-sm leading-relaxed text-[var(--text-charcoal)] sm:text-base">
          {testimonial.quote}
        </blockquote>
      </div>

      {/* Reviewer Identity (Initials Avatar or Image) */}
      <footer className="flex items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-4">
        <div className="flex items-center gap-3">
          {testimonial.profileImage ? (
            <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-[var(--border-hairline)]">
              <Image
                src={testimonial.profileImage}
                alt={testimonial.reviewerName}
                fill
                sizes="40px"
                className="object-cover"
              />
            </div>
          ) : (
            <div
              aria-hidden="true"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-cream)] font-display text-xs font-bold text-[var(--text-charcoal)]"
            >
              {initials}
            </div>
          )}

          <div className="min-w-0">
            <p className="font-display truncate text-sm font-bold text-[var(--text-charcoal)]">
              {testimonial.reviewerName}
            </p>
            <p className="truncate text-xs text-[var(--text-secondary)]">
              {testimonial.designation} · {testimonial.organization}
            </p>
          </div>
        </div>

        <span className="shrink-0 text-[11px] font-semibold text-[var(--text-secondary)]">
          {testimonial.date}
        </span>
      </footer>
    </motion.article>
  );
}
