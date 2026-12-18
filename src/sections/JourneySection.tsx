"use client";

import { JOURNEY_HEADER } from "@/data/journey";
import { SectionHeading } from "@/components/typography/SectionHeading";
import { DecorativeArrow } from "@/components/scrapbook/DecorativeArrow";
import { Sticker } from "@/components/stickers/Sticker";
import { FloatingSticker } from "@/components/stickers/FloatingSticker";
import { JourneyTimeline } from "@/components/journey/JourneyTimeline";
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
      <div className="flex w-full flex-col gap-12 px-5 sm:px-8 lg:gap-16 lg:px-12 xl:px-16">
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

        {/* 2. Hackathons & Events */}
        <HackathonsShowcase />

        {/* 3. Verified Internship Certificates Slot */}
        <div className="rounded-[var(--radius-md)] border border-dashed border-[var(--border-strong)] bg-[var(--bg-paper)]/80 p-6 shadow-[var(--shadow-paper)] sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--accent-cobalt)]">
                VERIFIED INTERNSHIPS
              </p>
              <h3 className="font-display text-lg font-bold text-[var(--text-charcoal)] sm:text-xl">
                CERTIFICATES &amp; EXPERIENCE
              </h3>
            </div>
            <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-cream)] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--text-secondary)]">
              [INTERNSHIP CERTIFICATES WILL BE ADDED HERE]
            </span>
          </div>
        </div>

        {/* 4. Other Technical Experiences */}
        <TechnicalActivities />
      </div>
    </section>
  );
}
