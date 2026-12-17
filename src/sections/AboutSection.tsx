"use client";

import { PERSONALITY_SECTION } from "@/data/about";
import { AboutIntro } from "@/components/about/AboutIntro";
import { AboutPhotoCollage } from "@/components/about/AboutPhotoCollage";
import { PersonalityItem } from "@/components/about/PersonalityItem";
import { ExplorationTags } from "@/components/about/ExplorationTags";
import { FunFactNotes } from "@/components/about/FunFactNotes";
import { DecorativeArrow } from "@/components/scrapbook/DecorativeArrow";
import { WordReveal } from "@/components/typography/WordReveal";

export interface AboutSectionProps {
  primaryPhotoSrc?: string;
  secondaryPhotoSrc?: string;
}

export function AboutSection({
  primaryPhotoSrc,
  secondaryPhotoSrc,
}: AboutSectionProps) {
  return (
    <section
      id="about"
      aria-label="About Adithyen"
      className="scroll-mt-20 overflow-x-clip border-b border-[var(--border-hairline)] py-[var(--section-py)]"
    >
      <div className="mx-auto flex max-w-[var(--container-max)] flex-col gap-16 px-5 sm:px-8 lg:gap-20 lg:px-12">
        {/* Top Spread: Intro Copy + Asymmetric Photo Collage */}
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <AboutIntro />
          </div>
          <div className="lg:col-span-5">
            <AboutPhotoCollage
              primaryPhotoSrc={primaryPhotoSrc}
              secondaryPhotoSrc={secondaryPhotoSrc}
            />
          </div>
        </div>

        {/* Middle Spread: Developer Personality */}
        <div className="space-y-8">
          <div className="flex flex-wrap items-center gap-3">
            <WordReveal
              as="h3"
              text={PERSONALITY_SECTION.title}
              stagger={0.045}
              className="font-display text-2xl font-bold tracking-tight text-[var(--text-charcoal)] sm:text-3xl"
            />
            <DecorativeArrow
              variant="straight"
              width={64}
              rotation={-6}
              className="hidden sm:inline-block"
            />
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PERSONALITY_SECTION.traits.map((trait, idx) => (
              <PersonalityItem key={trait.id} trait={trait} index={idx} />
            ))}
          </div>
        </div>

        {/* Currently Exploring & Personal Fun Fact Notes */}
        <div className="space-y-12">
          <ExplorationTags />
          <FunFactNotes />
        </div>
      </div>
    </section>
  );
}
