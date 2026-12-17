"use client";

import { JOURNEY_HEADER } from "@/data/journey";
import { SectionHeading } from "@/components/typography/SectionHeading";
import { DecorativeArrow } from "@/components/scrapbook/DecorativeArrow";
import { Sticker } from "@/components/stickers/Sticker";
import { FloatingSticker } from "@/components/stickers/FloatingSticker";
import { JourneyTimeline } from "@/components/journey/JourneyTimeline";
import { ExperienceShowcase } from "@/components/journey/ExperienceShowcase";
import { HackathonsShowcase } from "@/components/journey/HackathonsShowcase";
import { TechnicalActivities } from "@/components/journey/TechnicalActivities";

export function JourneySection() {
  return (
    <section
      id="journey"
      data-section-mood="journey"
      aria-label="Experience and Journey"
      className="scroll-mt-20 overflow-x-clip border-b border-[var(--border-hairline)] py-[var(--section-py)]"
    >
      <div className="mx-auto flex max-w-[var(--container-max)] flex-col gap-16 px-5 sm:px-8 lg:gap-24 lg:px-12">
        {/* Section Opening */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <SectionHeading
              label={JOURNEY_HEADER.sectionLabel}
              labelAccent="orange"
              title={JOURNEY_HEADER.sectionTitle}
              subtitle={JOURNEY_HEADER.subtitle}
              withUnderline
            />
          </div>

          <div className="flex items-center gap-3 self-start lg:self-end">
            <DecorativeArrow variant="curved" width={54} rotation={-12} />
            <span className="font-handwritten text-xl text-[var(--text-secondary)] sm:text-2xl">
              {JOURNEY_HEADER.annotation}
            </span>
            <FloatingSticker id="precision-compass" width={54} rotation={-8} floatY={4} decorative />
            <Sticker
              id="builder-stamp"
              width={96}
              rotation={4}
              decorative
              interactive={false}
            />
          </div>
        </div>

        {/* 1. Interactive Editorial Timeline */}
        <JourneyTimeline />

        {/* 2. Professional Experience */}
        <ExperienceShowcase />

        {/* 3. Hackathons & Events */}
        <HackathonsShowcase />

        {/* 4. Other Technical Experiences */}
        <TechnicalActivities />
      </div>
    </section>
  );
}
