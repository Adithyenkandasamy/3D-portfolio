"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, MapPin } from "lucide-react";
import { EXPERIENCES, type Experience } from "@/data/journey";
import { PaperCard } from "@/components/scrapbook/PaperCard";
import { Sticker } from "@/components/stickers/Sticker";
import { EditorialLabel } from "@/components/typography/EditorialLabel";
import { WordReveal } from "@/components/typography/WordReveal";
import { BrandMark } from "@/components/ui/BrandMark";
import { EASE_EDITORIAL, SPRING_PLAYFUL } from "@/lib/motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

function ExperienceCard({
  experience,
  index,
}: {
  experience: Experience;
  index: number;
}) {
  const [expanded, setExpanded] = useState(false);
  const reducedMotion = useReducedMotion();
  const detailsId = `exp-details-${experience.id}`;

  return (
    <motion.div
      whileHover={reducedMotion ? undefined : { y: -4, transition: SPRING_PLAYFUL }}
      className="h-full"
    >
      <PaperCard
        variant={index % 2 === 0 ? "paper" : "cream"}
        rotation={experience.rotation}
        withTape
        animationDelay={index * 0.1}
        className="flex h-full flex-col justify-between gap-5 p-6 sm:p-7"
      >
        <div>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <EditorialLabel accent={experience.accent}>
                  {experience.dateRange}
                </EditorialLabel>
                <span className="inline-flex items-center gap-1 text-xs text-[var(--text-secondary)]">
                  <MapPin className="h-3 w-3" aria-hidden="true" />
                  {experience.location}
                </span>
              </div>

              <h4 className="font-display pt-1 text-2xl font-bold tracking-tight text-[var(--text-charcoal)]">
                {experience.organization}
              </h4>
              <p className="text-sm font-semibold uppercase tracking-[0.06em] text-[var(--accent-cobalt)]">
                {experience.role}
              </p>
            </div>

            <Sticker
              id={experience.stickerId}
              width={66}
              rotation={experience.rotation * -4}
              decorative
            />
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {experience.summary}
          </p>

          {/* Tech Sticker Badges */}
          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            {experience.technologies.map((tech) => (
              <span
                key={tech.label}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-paper)] px-3 py-1 text-xs font-medium text-[var(--text-charcoal)] shadow-[var(--shadow-paper)]"
              >
                {tech.stickerId && (
                  <Sticker
                    id={tech.stickerId}
                    width={20}
                    decorative
                    interactive={false}
                  />
                )}
                <span>{tech.label}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Expandable Responsibilities */}
        <div className="border-t border-[var(--border-hairline)] pt-4">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              aria-controls={detailsId}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-paper)] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--text-charcoal)] transition-colors hover:bg-[var(--accent-yellow)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
            >
              <span>{expanded ? "Hide details" : "View responsibilities"}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  expanded ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>

            <BrandMark size="sm" variant="dark" className="opacity-70" />
          </div>

          <AnimatePresence initial={false}>
            {expanded && (
              <motion.div
                id={detailsId}
                initial={reducedMotion ? false : { opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={reducedMotion ? undefined : { opacity: 0, height: 0 }}
                transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                className="overflow-hidden"
              >
                <ul className="mt-4 space-y-2.5 border-t border-dashed border-[var(--border-hairline)] pt-4 text-sm leading-relaxed text-[var(--text-charcoal)]">
                  {experience.responsibilities.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-orange)]"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </PaperCard>
    </motion.div>
  );
}

export function ExperienceShowcase() {
  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <WordReveal
          as="h3"
          text="WHERE I'VE BUILT AND LEARNED."
          stagger={0.045}
          className="font-display text-2xl font-bold tracking-tight text-[var(--text-charcoal)] sm:text-3xl"
        />
        <span className="font-handwritten text-xl text-[var(--text-secondary)]">
          internships &amp; real-world shipping
        </span>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        {EXPERIENCES.map((exp, idx) => (
          <ExperienceCard key={exp.id} experience={exp} index={idx} />
        ))}
      </div>
    </div>
  );
}
