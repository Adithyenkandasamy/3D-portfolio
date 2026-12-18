"use client";

import { PROJECTS_HEADER } from "@/data/projects";
import { FEATURED_BUILDS } from "@/data/featuredBuilds";
import { SectionHeading } from "@/components/typography/SectionHeading";
import { EditorialLabel } from "@/components/typography/EditorialLabel";
import { InteractiveSticker } from "@/components/stickers/InteractiveSticker";
import { FloatingSticker } from "@/components/stickers/FloatingSticker";
import { PinnedProjectSpotlight } from "@/components/projects/PinnedProjectSpotlight";

export function ProjectsSection() {
  return (
    <section
      id="projects"
      data-section-mood="projects"
      aria-label="Featured Builds"
      className="scroll-mt-20 overflow-x-clip border-b border-[var(--border-hairline)] py-[var(--section-py)]"
    >
      <div className="flex w-full flex-col gap-10 px-5 sm:px-8 lg:gap-12 lg:px-12 xl:px-16">
        {/* Section Landing Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <SectionHeading
              label={PROJECTS_HEADER.sectionLabel}
              labelAccent="cobalt"
              title="FEATURED BUILDS."
              subtitle={PROJECTS_HEADER.subtitle}
              withUnderline
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start lg:self-end">
            <EditorialLabel accent="yellow">
              {FEATURED_BUILDS.length} Featured Builds
            </EditorialLabel>
            <span className="font-handwritten text-xl text-[var(--text-secondary)] sm:text-2xl">
              {PROJECTS_HEADER.annotation}
            </span>
            <FloatingSticker
              id="ship-it-badge"
              width={96}
              rotation={-4}
              floatY={4}
              decorative
            />
            <InteractiveSticker
              id="rocket"
              width={56}
              rotation={8}
              hoverLabel="LET'S SHIP IT"
            />
          </div>
        </div>

        {/* Sticky Paper-Clip Posters Flying In From Both Sides */}
        <PinnedProjectSpotlight builds={FEATURED_BUILDS} />
      </div>
    </section>
  );
}
