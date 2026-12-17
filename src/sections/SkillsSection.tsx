"use client";

import { SKILLS_HEADER } from "@/data/skills";
import { SectionHeading } from "@/components/typography/SectionHeading";
import { Sticker } from "@/components/stickers/Sticker";
import { FloatingSticker } from "@/components/stickers/FloatingSticker";
import { TechnologyWall } from "@/components/skills/TechnologyWall";
import { TechnologyCategoryExplorer } from "@/components/skills/TechnologyCategoryExplorer";
import { CurrentlyLearning } from "@/components/skills/CurrentlyLearning";
import { DevelopmentWorkflow } from "@/components/skills/DevelopmentWorkflow";
import { TechnologyConnections } from "@/components/skills/TechnologyConnections";

export function SkillsSection() {
  return (
    <section
      id="skills"
      data-section-mood="skills"
      aria-label="Skills and Technology Ecosystem"
      className="scroll-mt-20 overflow-x-clip border-b border-[var(--border-hairline)] py-[var(--section-py)]"
    >
      <div className="mx-auto flex max-w-[var(--container-max)] flex-col gap-16 px-5 sm:px-8 lg:gap-24 lg:px-12">
        {/* Section Opening */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <SectionHeading
              label={SKILLS_HEADER.sectionLabel}
              labelAccent="sage"
              title={SKILLS_HEADER.sectionTitle}
              subtitle={SKILLS_HEADER.subtitle}
              withUnderline
            />
          </div>

          <div className="flex items-center gap-3 self-start lg:self-end">
            <span className="font-handwritten text-xl text-[var(--text-secondary)] sm:text-2xl">
              {SKILLS_HEADER.annotation}
            </span>
            <FloatingSticker id="build-mode-badge" width={92} rotation={4} floatY={4} decorative />
            <Sticker
              id="mechanical-keyboard"
              width={92}
              rotation={-4}
              decorative
              interactive={false}
            />
          </div>
        </div>

        {/* 1. The Tech Wall Centerpiece */}
        <TechnologyWall />

        {/* 2. Interactive Category Explorer */}
        <TechnologyCategoryExplorer />

        {/* 3. Currently Exploring */}
        <CurrentlyLearning />

        {/* 4. Engineering Workflow */}
        <DevelopmentWorkflow />

        {/* 5. Technology Connections */}
        <TechnologyConnections />
      </div>
    </section>
  );
}
