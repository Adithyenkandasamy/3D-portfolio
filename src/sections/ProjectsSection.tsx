"use client";

import {
  PROJECTS_HEADER,
  getFeaturedProjects,
  getProjectCategories,
  getPublishedProjects,
} from "@/data/projects";
import { SectionHeading } from "@/components/typography/SectionHeading";
import { EditorialLabel } from "@/components/typography/EditorialLabel";
import { WordReveal } from "@/components/typography/WordReveal";
import { InteractiveSticker } from "@/components/stickers/InteractiveSticker";
import { FloatingSticker } from "@/components/stickers/FloatingSticker";
import { DeathNoteProjectBook } from "@/components/projects/DeathNoteProjectBook";
import { ProjectsDeskShowcase } from "@/components/projects/ProjectsDeskShowcase";
import { ProjectFilter } from "@/components/projects/ProjectFilter";

export function ProjectsSection() {
  const published = getPublishedProjects();
  const featured = getFeaturedProjects();
  const categories = getProjectCategories();

  return (
    <section
      id="projects"
      data-section-mood="projects"
      aria-label="Selected Projects"
      className="scroll-mt-20 overflow-x-clip border-b border-[var(--border-hairline)] py-[var(--section-py)]"
    >
      <div className="flex w-full flex-col gap-12 px-5 sm:px-8 lg:gap-14 lg:px-12 xl:px-16">
        {/* Section Landing Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <SectionHeading
              label={PROJECTS_HEADER.sectionLabel}
              labelAccent="cobalt"
              title={PROJECTS_HEADER.sectionTitle}
              subtitle={PROJECTS_HEADER.subtitle}
              withUnderline
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start lg:self-end">
            <EditorialLabel accent="yellow">
              {published.length} Published Projects
            </EditorialLabel>
            <span className="font-handwritten text-xl text-[var(--text-secondary)] sm:text-2xl">
              {PROJECTS_HEADER.annotation}
            </span>
            <FloatingSticker id="ship-it-badge" width={96} rotation={-4} floatY={4} decorative />
            <InteractiveSticker
              id="rocket"
              width={56}
              rotation={8}
              hoverLabel="LET'S SHIP IT"
            />
          </div>
        </div>

        {/* Featured Editorial Showcases — Death Note of Projects (Scroll-Driven Book) */}
        <DeathNoteProjectBook projects={featured} />

        {/* Interactive Spider-Man & Avengers Desk Monitor Showcase */}
        <ProjectsDeskShowcase projects={published} />

        {/* Interactive Category Filter & Archive */}
        <div id="projects-archive" className="space-y-6 scroll-mt-24 pt-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <WordReveal
              as="h3"
              text="EXPLORE ALL PROJECTS."
              stagger={0.045}
              className="font-display text-2xl font-bold tracking-tight text-[var(--text-charcoal)] sm:text-3xl"
            />
            <span className="font-handwritten text-xl text-[var(--text-secondary)]">
              filter by focus area
            </span>
          </div>

          <ProjectFilter projects={published} categories={categories} />
        </div>
      </div>
    </section>
  );
}
