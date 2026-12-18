"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useScroll } from "framer-motion";
import { ChevronDown, FileBadge, ImageIcon } from "lucide-react";
import { JOURNEY_MILESTONES, type JourneyMilestone } from "@/data/journey";
import { PaperCard } from "@/components/scrapbook/PaperCard";
import { Sticker } from "@/components/stickers/Sticker";
import { EditorialLabel } from "@/components/typography/EditorialLabel";
import {
  ImageLightboxModal,
  type LightboxImage,
} from "@/components/ui/ImageLightboxModal";
import { EASE_EDITORIAL, EDITORIAL_REVEAL, SPRING_PLAYFUL } from "@/lib/motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

function MilestoneCard({
  milestone,
  isExpanded,
  onToggle,
  onOpenImage,
  index,
}: {
  milestone: JourneyMilestone;
  isExpanded: boolean;
  onToggle: () => void;
  onOpenImage: (img: LightboxImage) => void;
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

                {milestone.category === "internship" &&
                  (milestone.certificateUrl || milestone.teamPhotoSrc ? (
                    <div className="grid gap-3 pt-2 sm:grid-cols-2">
                      {/* Internship Certificate Sticker */}
                      {milestone.certificateUrl && (
                        <div className="flex flex-col justify-between gap-2 rounded-[var(--radius-sm)] border border-dashed border-[var(--border-strong)] bg-[var(--bg-cream)]/75 p-3">
                          <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--accent-cobalt)]">
                            <FileBadge className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Verified Certificate</span>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              onOpenImage({
                                src: milestone.certificateUrl!,
                                alt: `${milestone.organization} internship certificate`,
                                caption: `${milestone.title} — ${milestone.organization}`,
                              })
                            }
                            className="group relative flex flex-col gap-1.5 rounded-[var(--radius-sm)] border-2 border-[var(--bg-paper)] bg-[var(--bg-paper)] p-1.5 text-left shadow-[var(--shadow-sticker)] transition-transform duration-200 hover:-translate-y-0.5 hover:rotate-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-cobalt)]"
                          >
                            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-[var(--bg-cream)]">
                              <Image
                                src={milestone.certificateUrl}
                                alt={`${milestone.organization} internship certificate`}
                                fill
                                sizes="240px"
                                className="object-cover transition-transform duration-300 group-hover:scale-105"
                              />
                            </div>
                            <span className="text-[10px] font-bold uppercase tracking-[0.08em] text-[var(--accent-cobalt)]">
                              Tap to inspect certificate →
                            </span>
                          </button>
                        </div>
                      )}

                      {/* Team Working Photo Slot (or Stickers when no group photo) */}
                      {milestone.teamPhotoSrc ? (
                        <div className="flex flex-col justify-between gap-2 rounded-[var(--radius-sm)] border border-dashed border-[var(--border-strong)] bg-[var(--bg-cream)]/75 p-3">
                          <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--text-charcoal)]">
                            <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Team Working Photo</span>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              onOpenImage({
                                src: milestone.teamPhotoSrc!,
                                alt: `${milestone.organization} team working photo`,
                                caption: `${milestone.organization} — Team Photo`,
                              })
                            }
                            className="group relative flex flex-col gap-1.5 rounded-[var(--radius-sm)] border-2 border-[var(--bg-paper)] bg-[var(--bg-paper)] p-1.5 text-left shadow-[var(--shadow-sticker)] transition-transform duration-200 hover:-translate-y-0.5 hover:-rotate-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-cobalt)]"
                          >
                            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-[var(--bg-cream)]">
                              <Image
                                src={milestone.teamPhotoSrc}
                                alt={`${milestone.organization} team working photo`}
                                fill
                                sizes="240px"
                                className="object-cover transition-transform duration-300 group-hover:scale-105"
                              />
                            </div>
                            <span className="text-[10px] font-bold uppercase tracking-[0.08em] text-[var(--text-charcoal)]">
                              Tap to inspect photo →
                            </span>
                          </button>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center justify-center gap-3 rounded-[var(--radius-sm)] border border-dashed border-[var(--border-strong)] bg-[var(--bg-cream)]/60 p-4 text-center">
                          <div className="flex items-center gap-3">
                            <Sticker
                              id="laptop-code"
                              width={44}
                              rotation={-8}
                              decorative
                            />
                            <Sticker
                              id="headphones"
                              width={40}
                              rotation={10}
                              decorative
                            />
                            <Sticker
                              id="coffee-cup"
                              width={36}
                              rotation={-5}
                              decorative
                            />
                          </div>
                          <span className="font-handwritten text-base text-[var(--text-secondary)]">
                            heads-down building &amp; shipping
                          </span>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="flex items-center justify-between gap-4 rounded-[var(--radius-sm)] border border-dashed border-[var(--border-strong)] bg-[var(--bg-cream)]/60 px-4 py-2.5">
                      <span className="font-handwritten text-base text-[var(--text-secondary)]">
                        heads-down building &amp; shipping
                      </span>
                      <div className="flex items-center gap-3">
                        <Sticker
                          id="laptop-code"
                          width={40}
                          rotation={-8}
                          decorative
                        />
                        <Sticker
                          id="headphones"
                          width={36}
                          rotation={10}
                          decorative
                        />
                        <Sticker
                          id="coffee-cup"
                          width={34}
                          rotation={-5}
                          decorative
                        />
                      </div>
                    </div>
                  ))}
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
  const [lightbox, setLightbox] = useState<LightboxImage | null>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 70%"],
  });

  return (
    <div ref={timelineRef} className="relative py-4">
      {/* Desktop Center Line Track & Scroll-Drawn Progress Line */}
      <div
        aria-hidden="true"
        className="absolute bottom-4 left-4 top-4 w-[2px] bg-[var(--border-strong)] md:left-1/2 md:-translate-x-1/2"
      >
        <motion.div
          className="h-full w-full origin-top bg-[var(--accent-cobalt)]"
          style={reducedMotion ? undefined : { scaleY: scrollYProgress }}
        />
      </div>

      <div className="space-y-10 md:space-y-14">
        {JOURNEY_MILESTONES.map((milestone, index) => {
          const isExpanded = expandedId === milestone.id;
          const isLeft = milestone.side === "left";

          return (
            <div
              key={milestone.id}
              className="relative grid grid-cols-1 items-center gap-6 pl-10 md:grid-cols-[minmax(0,1fr)_3.5rem_minmax(0,1fr)] md:gap-0 md:pl-0"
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
                className={
                  isLeft ? "md:order-1" : "md:order-1 md:text-right"
                }
              >
                {isLeft ? (
                  <MilestoneCard
                    milestone={milestone}
                    isExpanded={isExpanded}
                    onToggle={() =>
                      setExpandedId(isExpanded ? null : milestone.id)
                    }
                    onOpenImage={setLightbox}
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
              <div className="hidden md:order-2 md:block" />

              {/* Right Slot (Oversized Date or Card) */}
              <div
                className={
                  isLeft ? "md:order-3 md:text-left" : "md:order-3"
                }
              >
                {!isLeft ? (
                  <MilestoneCard
                    milestone={milestone}
                    isExpanded={isExpanded}
                    onToggle={() =>
                      setExpandedId(isExpanded ? null : milestone.id)
                    }
                    onOpenImage={setLightbox}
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

      <ImageLightboxModal
        image={lightbox}
        onClose={() => setLightbox(null)}
      />
    </div>
  );
}
