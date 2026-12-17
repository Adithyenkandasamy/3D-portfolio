"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { JOURNEY_MILESTONES, type JourneyMilestone } from "@/data/journey";
import { PaperCard } from "@/components/scrapbook/PaperCard";
import { Sticker } from "@/components/stickers/Sticker";
import { EditorialLabel } from "@/components/typography/EditorialLabel";
import { EASE_EDITORIAL, EDITORIAL_REVEAL, SPRING_PLAYFUL } from "@/lib/motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

function MilestoneCard({
  milestone,
  isExpanded,
  onToggle,
  index,
}: {
  milestone: JourneyMilestone;
  isExpanded: boolean;
  onToggle: () => void;
  index: number;
}) {
  const reducedMotion = useReducedMotion();
  const panelId = `milestone-details-${milestone.id}`;

  return (
    <motion.div
      variants={reducedMotion ? undefined : EDITORIAL_REVEAL}
      initial={reducedMotion ? false : "hidden"}
      whileInView={reducedMotion ? undefined : "visible"}
      viewport={{ once: true, amount: 0.2 }}
      custom={index * 0.08}
      whileHover={
        reducedMotion
          ? undefined
          : { y: -3, transition: SPRING_PLAYFUL }
      }
      className="w-full"
    >
      <PaperCard
        variant={index % 2 === 0 ? "paper" : "cream"}
        rotation={milestone.side === "left" ? -0.8 : 0.8}
        withTape={index === 1}
        className={`transition-colors ${
          isExpanded ? "border-[var(--border-strong)]" : ""
        }`}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <EditorialLabel accent={milestone.accent}>
                {milestone.category}
              </EditorialLabel>
              <span className="text-xs font-medium text-[var(--text-secondary)]">
                {milestone.dateRange}
              </span>
            </div>

            <h4 className="font-display text-xl font-bold tracking-tight text-[var(--text-charcoal)] sm:text-2xl">
              {milestone.title}
            </h4>
            <p className="text-xs font-semibold uppercase tracking-[0.07em] text-[var(--text-secondary)]">
              {milestone.organization}
            </p>
          </div>

          <Sticker
            id={milestone.stickerId}
            width={54}
            rotation={milestone.side === "left" ? 6 : -6}
            decorative
            interactive={false}
            className="shrink-0"
          />
        </div>

        <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
          {milestone.summary}
        </p>

        {/* Expand/Collapse Button */}
        <div className="mt-4 flex items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-3">
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={isExpanded}
            aria-controls={panelId}
            className="inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--text-charcoal)] transition-colors hover:text-[var(--accent-cobalt)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
          >
            <span>{isExpanded ? "Hide details" : "Inspect milestone"}</span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform duration-200 ${
                isExpanded ? "rotate-180" : ""
              }`}
              aria-hidden="true"
            />
          </button>

          <span className="font-handwritten text-base text-[var(--text-secondary)]">
            {milestone.yearLabel}
          </span>
        </div>

        {/* Expandable Details */}
        <AnimatePresence initial={false}>
          {isExpanded && (
            <motion.div
              id={panelId}
              initial={reducedMotion ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={reducedMotion ? undefined : { opacity: 0, height: 0 }}
              transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
              className="overflow-hidden"
            >
              <div className="mt-4 space-y-3 border-t border-dashed border-[var(--border-hairline)] pt-4">
                <ul className="space-y-2 text-sm leading-relaxed text-[var(--text-charcoal)]">
                  {milestone.details.map((detail, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-cobalt)]"
                      />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {milestone.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-cream)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </PaperCard>
    </motion.div>
  );
}

export function JourneyTimeline() {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const container = timelineRef.current;
    const line = lineRef.current;
    if (!container || !line || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top 78%",
            end: "bottom 70%",
            scrub: true,
          },
        }
      );
    }, container);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div ref={timelineRef} className="relative py-4">
      {/* Desktop Center Line Track & Scroll-Drawn Progress Line */}
      <div
        aria-hidden="true"
        className="absolute bottom-4 left-4 top-4 w-px bg-[var(--border-hairline)] md:left-1/2 md:-translate-x-1/2"
      >
        <div
          ref={lineRef}
          className="h-full w-full origin-top bg-[var(--accent-cobalt)]"
          style={reducedMotion ? undefined : { transform: "scaleY(0)" }}
        />
      </div>

      <div className="space-y-10 md:space-y-14">
        {JOURNEY_MILESTONES.map((milestone, index) => {
          const isExpanded = expandedId === milestone.id;
          const isLeft = milestone.side === "left";

          return (
            <div
              key={milestone.id}
              className="relative grid grid-cols-1 items-center gap-6 pl-10 md:grid-cols-12 md:gap-8 md:pl-0"
            >
              {/* Timeline Node Dot */}
              <div
                aria-hidden="true"
                className="absolute left-4 top-7 z-10 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full border-2 border-[var(--bg-paper)] bg-[var(--text-charcoal)] shadow-sm md:left-1/2 md:top-1/2 md:-translate-y-1/2"
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full transition-colors ${
                    isExpanded ? "bg-[var(--accent-yellow)]" : "bg-[var(--bg-paper)]"
                  }`}
                />
              </div>

              {/* Left Slot (Card or Oversized Date) */}
              <div
                className={`md:col-span-5 ${
                  isLeft ? "md:order-1" : "md:order-1 md:text-right"
                }`}
              >
                {isLeft ? (
                  <MilestoneCard
                    milestone={milestone}
                    isExpanded={isExpanded}
                    onToggle={() =>
                      setExpandedId(isExpanded ? null : milestone.id)
                    }
                    index={index}
                  />
                ) : (
                  <div className="hidden md:block pr-4">
                    <span className="font-display text-4xl font-bold tracking-tight text-[var(--text-charcoal)]/20 lg:text-5xl">
                      {milestone.yearLabel}
                    </span>
                  </div>
                )}
              </div>

              {/* Center Spacer */}
              <div className="hidden md:order-2 md:col-span-2 md:block" />

              {/* Right Slot (Oversized Date or Card) */}
              <div
                className={`md:col-span-5 ${
                  isLeft ? "md:order-3 md:text-left" : "md:order-3"
                }`}
              >
                {!isLeft ? (
                  <MilestoneCard
                    milestone={milestone}
                    isExpanded={isExpanded}
                    onToggle={() =>
                      setExpandedId(isExpanded ? null : milestone.id)
                    }
                    index={index}
                  />
                ) : (
                  <div className="hidden md:block pl-4">
                    <span className="font-display text-4xl font-bold tracking-tight text-[var(--text-charcoal)]/20 lg:text-5xl">
                      {milestone.yearLabel}
                    </span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
