"use client";

import { motion } from "framer-motion";
import { BUILDER_SECTION, type BuilderArea } from "@/data/about";
import { PaperCard } from "@/components/scrapbook/PaperCard";
import { DecorativeArrow } from "@/components/scrapbook/DecorativeArrow";
import { Sticker } from "@/components/stickers/Sticker";
import { EditorialLabel } from "@/components/typography/EditorialLabel";
import { WordReveal } from "@/components/typography/WordReveal";
import { SPRING_PLAYFUL } from "@/lib/motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const SPAN_CLASSES: string[] = [
  "lg:col-span-6",
  "lg:col-span-6",
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-6",
  "lg:col-span-6",
];

function BuilderAreaCard({
  area,
  index,
  spanClass,
}: {
  area: BuilderArea;
  index: number;
  spanClass: string;
}) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      className={spanClass}
      whileHover={
        reducedMotion
          ? undefined
          : {
              y: -4,
              rotate: 0,
              transition: SPRING_PLAYFUL,
            }
      }
    >
      <PaperCard
        variant={index % 2 === 0 ? "paper" : "cream"}
        rotation={area.rotation}
        animationDelay={index * 0.05}
        className="flex h-full flex-col justify-between gap-4 transition-shadow duration-200 hover:shadow-[var(--shadow-lifted)]"
      >
        <div className="space-y-3">
          <div className="flex items-start justify-between gap-3">
            <EditorialLabel accent={area.accent}>
              0{index + 1} · Focus
            </EditorialLabel>
            <Sticker
              id={area.stickerId}
              width={54}
              rotation={index % 2 === 0 ? 6 : -6}
              decorative
              interactive={false}
            />
          </div>

          <h4 className="font-display text-lg font-bold leading-snug text-[var(--text-charcoal)] sm:text-xl">
            {area.title}
          </h4>

          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            {area.description}
          </p>
        </div>

        {area.examples.length > 0 && (
          <div className="flex flex-wrap gap-1.5 border-t border-[var(--border-hairline)] pt-3">
            {area.examples.map((example) => (
              <span
                key={example}
                className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-paper)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-charcoal)]"
              >
                {example}
              </span>
            ))}
          </div>
        )}
      </PaperCard>
    </motion.div>
  );
}

export function AboutBuilder() {
  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-3">
          <WordReveal
            as="h3"
            text={BUILDER_SECTION.title}
            stagger={0.04}
            className="font-display text-2xl font-bold tracking-tight text-[var(--text-charcoal)] sm:text-3xl lg:text-4xl"
          />
          <DecorativeArrow
            variant="straight"
            width={62}
            rotation={-6}
            className="hidden sm:inline-block"
          />
          <span className="font-handwritten text-xl text-[var(--text-secondary)]">
            {BUILDER_SECTION.annotation}
          </span>
        </div>

        <p className="max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
          {BUILDER_SECTION.subtitle}
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-12">
        {BUILDER_SECTION.areas.map((area, idx) => (
          <BuilderAreaCard
            key={area.id}
            area={area}
            index={idx}
            spanClass={SPAN_CLASSES[idx] ?? "lg:col-span-4"}
          />
        ))}
      </div>
    </div>
  );
}
