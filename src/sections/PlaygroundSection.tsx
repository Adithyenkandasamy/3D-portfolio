"use client";

import {
  PLAYGROUND_HEADER,
  getExperimentCategories,
  getFeaturedExperiments,
  getPublishedExperiments,
} from "@/data/experiments";
import { SectionHeading } from "@/components/typography/SectionHeading";
import { EditorialLabel } from "@/components/typography/EditorialLabel";
import { WordReveal } from "@/components/typography/WordReveal";
import { DecorativeArrow } from "@/components/scrapbook/DecorativeArrow";
import { Sticker } from "@/components/stickers/Sticker";
import { InteractiveSticker } from "@/components/stickers/InteractiveSticker";
import { FeaturedExperiment } from "@/components/playground/FeaturedExperiment";
import { ExperimentFilters } from "@/components/playground/ExperimentFilters";
import { SnakeGame } from "@/components/playground/SnakeGame";

export function PlaygroundSection() {
  const published = getPublishedExperiments();
  const featured = getFeaturedExperiments();
  const categories = getExperimentCategories();

  return (
    <section
      id="playground"
      data-section-mood="playground"
      aria-label="The Playground"
      className="scroll-mt-20 overflow-x-clip border-b border-[var(--border-hairline)] py-[var(--section-py)]"
    >
      <div className="mx-auto flex max-w-[var(--container-max)] flex-col gap-16 px-5 sm:px-8 lg:gap-24 lg:px-12">
        {/* Section Opening */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <SectionHeading
              label={PLAYGROUND_HEADER.sectionLabel}
              labelAccent="pink"
              title={PLAYGROUND_HEADER.sectionTitle}
              subtitle={PLAYGROUND_HEADER.subtitle}
              withUnderline
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start lg:self-end">
            <EditorialLabel accent="coral">
              {published.length} Published Experiments
            </EditorialLabel>
            <DecorativeArrow variant="curved" width={48} rotation={12} />
            <span className="font-handwritten text-xl text-[var(--text-charcoal)] sm:text-2xl">
              {PLAYGROUND_HEADER.annotation}
            </span>
            <InteractiveSticker
              id="gaming-controller"
              width={62}
              rotation={-6}
              hoverLabel="PLAYER ONE"
            />
            <Sticker
              id="red-lightning-bolt"
              width={36}
              rotation={10}
              decorative
              interactive={false}
            />
          </div>
        </div>

        {/* Interactive Snake Game */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <WordReveal
              as="h3"
              text="RETRO SNAKE ARCADE."
              stagger={0.045}
              className="font-display text-2xl font-bold tracking-tight text-[var(--text-charcoal)] sm:text-3xl"
            />
            <span className="font-handwritten text-xl text-[var(--text-secondary)]">
              take a quick break &amp; beat the high score
            </span>
          </div>
          <SnakeGame />
        </div>

        {/* Featured Experiments */}
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <WordReveal
              as="h3"
              text="FEATURED EXPERIMENTS."
              stagger={0.045}
              className="font-display text-2xl font-bold tracking-tight text-[var(--text-charcoal)] sm:text-3xl"
            />
            <span className="font-handwritten text-xl text-[var(--text-secondary)]">
              prototypes &amp; curiosity builds
            </span>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            {featured.map((exp, idx) => (
              <FeaturedExperiment key={exp.id} experiment={exp} index={idx} />
            ))}
          </div>
        </div>

        {/* Filterable Experiment Archive */}
        <div className="space-y-6">
          <WordReveal
            as="h3"
            text="ALL LAB NOTES."
            stagger={0.045}
            className="font-display text-2xl font-bold tracking-tight text-[var(--text-charcoal)] sm:text-3xl"
          />
          <ExperimentFilters experiments={published} categories={categories} />
        </div>
      </div>
    </section>
  );
}
