"use client";

import {
  FEATURED_BUILDS,
  FEATURED_BUILDS_HEADER,
} from "@/data/featuredBuilds";
import { SectionHeading } from "@/components/typography/SectionHeading";
import { FloatingSticker } from "@/components/stickers/FloatingSticker";
import { FeaturedBuildsShowcase } from "@/components/builds/FeaturedBuildsShowcase";

export function SkillsSection() {
  return (
    <section
      id="skills"
      data-section-mood="skills"
      aria-label="Featured Builds"
      className="scroll-mt-20 overflow-x-clip border-b border-[var(--border-hairline)] py-[var(--section-py)]"
    >
      <div className="flex w-full flex-col gap-10 px-5 sm:px-8 lg:gap-12 lg:px-12 xl:px-16">
        {/* Section Opening */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <SectionHeading
              label={FEATURED_BUILDS_HEADER.sectionLabel}
              labelAccent="sage"
              title={FEATURED_BUILDS_HEADER.sectionTitle}
              subtitle={FEATURED_BUILDS_HEADER.subtitle}
              withUnderline
            />
          </div>

          <div className="flex items-center gap-3 self-start lg:self-end">
            <span className="font-handwritten text-xl text-[var(--text-secondary)] sm:text-2xl">
              {FEATURED_BUILDS_HEADER.annotation}
            </span>
            <FloatingSticker
              id="build-mode-badge"
              width={92}
              rotation={4}
              floatY={4}
              decorative
            />
          </div>
        </div>

        {/* Curated 5-Build Editorial Sequence */}
        <FeaturedBuildsShowcase builds={FEATURED_BUILDS} />
      </div>
    </section>
  );
}
