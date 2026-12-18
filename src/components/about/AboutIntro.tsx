"use client";

import { ABOUT_INTRO } from "@/data/about";
import { DecorativeArrow } from "@/components/scrapbook/DecorativeArrow";
import { PaperCard } from "@/components/scrapbook/PaperCard";
import { Sticker } from "@/components/stickers/Sticker";
import { SectionHeading } from "@/components/typography/SectionHeading";
import { TextReveal } from "@/components/typography/TextReveal";
import { WordReveal } from "@/components/typography/WordReveal";
import { BrandMark } from "@/components/ui/BrandMark";

export function AboutIntro() {
  return (
    <div className="flex flex-col gap-8">
      {/* Section Opening */}
      <div className="relative">
        <SectionHeading
          label={ABOUT_INTRO.sectionLabel}
          labelAccent="cobalt"
          title={ABOUT_INTRO.sectionTitle}
          withUnderline
        />

        <div className="mt-3 flex items-center gap-2.5">
          <DecorativeArrow variant="curved" width={54} rotation={8} />
          <span className="font-handwritten text-xl text-[var(--text-secondary)] sm:text-2xl">
            {ABOUT_INTRO.annotation}
          </span>
          <Sticker
            id="yellow-star"
            width={34}
            rotation={14}
            decorative
            interactive={false}
          />
        </div>
      </div>

      {/* Personal Introduction Copy on Paper Surface */}
      <PaperCard variant="paper" rotation={-0.5} withTape className="max-w-2xl">
        <div className="flex items-center justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
          <WordReveal
            as="h3"
            text={ABOUT_INTRO.headline}
            delay={0.05}
            stagger={0.05}
            className="font-display text-2xl font-bold tracking-tight text-[var(--text-charcoal)] sm:text-3xl"
          />
          <BrandMark size="sm" variant="dark" />
        </div>

        <div className="mt-5 space-y-4 text-base leading-relaxed text-[var(--text-charcoal)] sm:text-[1.0625rem]">
          {ABOUT_INTRO.paragraphs.map((paragraph, idx) => (
            <TextReveal
              key={idx}
              delay={0.14 + idx * 0.14}
              duration={0.6}
              className="text-[var(--text-secondary)]"
            >
              <p>{paragraph}</p>
            </TextReveal>
          ))}
        </div>
      </PaperCard>
    </div>
  );
}
