"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ABOUT_JOURNEY_SECTION,
  type AboutJourneyMilestone,
} from "@/data/about";
import { DecorativeArrow } from "@/components/scrapbook/DecorativeArrow";
import { PaperCard } from "@/components/scrapbook/PaperCard";
import { Sticker } from "@/components/stickers/Sticker";
import { EditorialLabel } from "@/components/typography/EditorialLabel";
import { WordReveal } from "@/components/typography/WordReveal";
import { SPRING_PLAYFUL } from "@/lib/motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const CATEGORY_LABEL: Record<AboutJourneyMilestone["category"], string> = {
  internship: "Internship",
  education: "Education",
  activity: "Lab & Mentoring",
};

export function AboutJourney() {
  const reducedMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<string>(
    ABOUT_JOURNEY_SECTION.milestones[0]?.id ?? ""
  );

  const activeMilestone =
    ABOUT_JOURNEY_SECTION.milestones.find((m) => m.id === activeId) ??
    ABOUT_JOURNEY_SECTION.milestones[0];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-3">
          <WordReveal
            as="h3"
            text={ABOUT_JOURNEY_SECTION.title}
            stagger={0.04}
            className="font-display text-2xl font-bold tracking-tight text-[var(--text-charcoal)] sm:text-3xl lg:text-4xl"
          />
          <DecorativeArrow
            variant="curved"
            width={56}
            rotation={6}
            className="hidden sm:inline-block"
          />
          <span className="font-handwritten text-xl text-[var(--text-secondary)]">
            click a milestone
          </span>
        </div>

        <p className="max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
          {ABOUT_JOURNEY_SECTION.subtitle}
        </p>
      </div>

      {/* Compact Interactive Timeline */}
      <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
        {/* Timeline Spine & Selectable Markers */}
        <div className="relative space-y-3 pl-6 lg:col-span-5">
          <div
            aria-hidden="true"
            className="absolute bottom-3 left-2 top-3 w-0.5 bg-[var(--border-strong)]"
          />

          {ABOUT_JOURNEY_SECTION.milestones.map((milestone) => {
            const isSelected = milestone.id === activeMilestone?.id;
            return (
              <button
                key={milestone.id}
                type="button"
                onClick={() => setActiveId(milestone.id)}
                aria-pressed={isSelected}
                className={`group relative flex w-full flex-col items-start gap-1 rounded-[var(--radius-md)] border px-4 py-3 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-cobalt)] ${
                  isSelected
                    ? "border-[var(--border-strong)] bg-[var(--bg-paper)] shadow-[var(--shadow-paper)]"
                    : "border-[var(--border-hairline)] bg-[var(--bg-cream)]/70 hover:bg-[var(--bg-paper)]"
                }`}
              >
                {/* Timeline Marker Dot */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[22px] top-4 h-3.5 w-3.5 rounded-full border-2 transition-transform duration-200 ${
                    isSelected
                      ? "scale-110 border-[var(--text-charcoal)] bg-[var(--accent-cobalt)]"
                      : "border-[var(--border-strong)] bg-[var(--bg-paper)] group-hover:scale-110"
                  }`}
                />

                <div className="flex w-full items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--accent-cobalt)]">
                    {milestone.period}
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[var(--text-secondary)]">
                    {CATEGORY_LABEL[milestone.category]}
                  </span>
                </div>

                <span className="font-display text-base font-bold text-[var(--text-charcoal)]">
                  {milestone.title}
                </span>
                <span className="text-xs text-[var(--text-secondary)]">
                  {milestone.organization}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Milestone Editorial Card */}
        <div className="lg:col-span-7">
          {activeMilestone && (
            <AnimatePresence mode="wait">
              <motion.div
                key={activeMilestone.id}
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={reducedMotion ? { duration: 0 } : SPRING_PLAYFUL}
              >
                <PaperCard
                  variant="paper"
                  rotation={activeMilestone.rotation}
                  withTape
                  className="space-y-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <EditorialLabel accent={activeMilestone.accent}>
                          {CATEGORY_LABEL[activeMilestone.category]}
                        </EditorialLabel>
                        <span className="text-xs font-semibold text-[var(--text-secondary)]">
                          {activeMilestone.period}
                        </span>
                      </div>
                      <h4 className="font-display text-xl font-bold text-[var(--text-charcoal)] sm:text-2xl">
                        {activeMilestone.title}
                      </h4>
                      <p className="text-sm font-medium text-[var(--text-secondary)]">
                        {activeMilestone.organization}
                      </p>
                    </div>

                    <Sticker
                      id={activeMilestone.stickerId}
                      width={64}
                      rotation={6}
                      decorative
                      interactive={false}
                    />
                  </div>

                  <p className="text-sm leading-relaxed text-[var(--text-charcoal)] sm:text-base">
                    {activeMilestone.summary}
                  </p>

                  <div className="flex flex-wrap gap-2 border-t border-[var(--border-hairline)] pt-3">
                    {activeMilestone.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-cream)] px-3 py-1 text-xs font-medium text-[var(--text-charcoal)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </PaperCard>
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </div>
    </div>
  );
}
