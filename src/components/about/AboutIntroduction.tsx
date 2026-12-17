"use client";

import { Download } from "lucide-react";
import { ABOUT_INTRO } from "@/data/about";
import { Polaroid } from "@/components/scrapbook/Polaroid";
import { PaperCard } from "@/components/scrapbook/PaperCard";
import { DecorativeArrow } from "@/components/scrapbook/DecorativeArrow";
import { Sticker } from "@/components/stickers/Sticker";
import { InteractiveSticker } from "@/components/stickers/InteractiveSticker";
import { FloatingSticker } from "@/components/stickers/FloatingSticker";
import { SectionHeading } from "@/components/typography/SectionHeading";
import { CharacterReveal } from "@/components/typography/CharacterReveal";
import { TextReveal } from "@/components/typography/TextReveal";
import { AnimatedAnnotation } from "@/components/typography/AnimatedAnnotation";
import { BrandMark } from "@/components/ui/BrandMark";
import { StickerMusicPlayer } from "@/components/music/StickerMusicPlayer";

export interface AboutIntroductionProps {
  primaryPhotoSrc?: string;
  resumeHref?: string;
}

export function AboutIntroduction({
  primaryPhotoSrc,
  resumeHref,
}: AboutIntroductionProps) {
  const resolvedResumeHref = resumeHref ?? ABOUT_INTRO.resumeHref;

  return (
    <div className="space-y-10">
      {/* Section Header */}
      <SectionHeading
        label={ABOUT_INTRO.sectionLabel}
        labelAccent="cobalt"
        title={ABOUT_INTRO.sectionTitle}
        withUnderline
      />

      {/* Asymmetric Editorial Spread */}
      <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
        {/* LEFT: Large Polaroid + Floating 3D Stickers + Handwritten Annotations */}
        <div className="relative mx-auto flex w-full max-w-[380px] flex-col items-center px-4 py-4 lg:col-span-5 lg:max-w-none">
          {/* Torn paper backing */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-2 top-6 hidden opacity-85 sm:block"
          >
            <Sticker
              id="torn-cream-paper"
              width={230}
              rotation={-6}
              decorative
              interactive={false}
            />
          </div>

          {/* Primary Large Polaroid */}
          <div className="relative z-10 w-full max-w-[320px] sm:max-w-[340px]">
            <Polaroid
              src={primaryPhotoSrc}
              alt="Adithyen portrait"
              caption="always exploring"
              rotation={-2.5}
              withTape
              aspect="portrait"
              className="!max-w-none"
            />

            {/* Floating Coffee Cup Sticker */}
            <div className="pointer-events-none absolute -left-7 bottom-12 z-20 hidden sm:block">
              <FloatingSticker
                id="coffee-cup"
                width={72}
                rotation={-12}
                floatY={5}
                floatDuration={5.4}
                decorative
              />
            </div>

            {/* Interactive Lightbulb Sticker */}
            <div className="absolute -right-6 top-8 z-20 hidden sm:block">
              <InteractiveSticker
                id="lightbulb"
                width={64}
                rotation={10}
                hoverLabel="IDEAS"
                decorative
              />
            </div>

            {/* Floating Curious Badge */}
            <div className="pointer-events-none absolute -bottom-5 -right-4 z-20 hidden sm:block">
              <FloatingSticker
                id="curious-badge"
                width={112}
                rotation={5}
                floatY={4}
                floatDuration={6.1}
                decorative
              />
            </div>
          </div>

          {/* Handwritten Annotations Cluster */}
          <div className="relative z-10 mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 lg:justify-start">
            <AnimatedAnnotation
              text={ABOUT_INTRO.annotations[0]}
              withArrow
              arrowVariant="curved"
              arrowRotation={-8}
              delay={0.1}
            />
            <span className="font-handwritten rotate-1 text-lg text-[var(--accent-cobalt)] sm:text-xl">
              {ABOUT_INTRO.annotations[1]}
            </span>
            <span className="font-handwritten -rotate-1 text-lg text-[var(--text-secondary)] sm:text-xl">
              · {ABOUT_INTRO.annotations[2]}
            </span>
          </div>
        </div>

        {/* RIGHT: Oversized Typography + Intro Paragraphs + Personal Info + Music + Resume */}
        <div className="flex flex-col gap-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
            <CharacterReveal
              as="h3"
              text={ABOUT_INTRO.headline}
              stagger={0.028}
              className="font-display text-3xl font-bold tracking-tight text-[var(--text-charcoal)] sm:text-4xl lg:text-5xl"
            />
            <BrandMark size="sm" variant="dark" />
          </div>

          <PaperCard variant="paper" rotation={-0.4} withTape>
            <div className="space-y-4 text-base leading-relaxed sm:text-[1.0625rem]">
              {ABOUT_INTRO.paragraphs.map((paragraph, idx) => (
                <TextReveal
                  key={idx}
                  delay={0.1 + idx * 0.12}
                  duration={0.55}
                  className="text-[var(--text-secondary)]"
                >
                  <p>{paragraph}</p>
                </TextReveal>
              ))}
            </div>

            {/* Personal Info Labels */}
            <dl className="mt-6 grid gap-3 border-t border-[var(--border-hairline)] pt-5 sm:grid-cols-3">
              {ABOUT_INTRO.personalInfo.map((item) => (
                <div
                  key={item.label}
                  className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-cream)] px-3.5 py-2.5"
                >
                  <dt className="text-[10px] font-bold uppercase tracking-[0.09em] text-[var(--text-secondary)]">
                    {item.label}
                  </dt>
                  <dd className="mt-0.5 text-sm font-semibold text-[var(--text-charcoal)]">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </PaperCard>

          {/* Collectible Music Sticker + Optional Resume Download + Annotation */}
          <div className="flex flex-wrap items-center gap-5 pt-1">
            <StickerMusicPlayer />

            <div className="flex flex-col items-start gap-3">
              {resolvedResumeHref && (
                <a
                  href={resolvedResumeHref}
                  download
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--text-charcoal)] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.08em] text-[var(--bg-paper)] shadow-[var(--shadow-paper)] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-cobalt)]"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              )}

              <div className="flex items-center gap-2">
                <DecorativeArrow variant="straight" width={44} rotation={-6} />
                <span className="font-handwritten text-xl text-[var(--text-secondary)]">
                  {ABOUT_INTRO.annotations[3]}
                </span>
                <Sticker
                  id="yellow-star"
                  width={30}
                  rotation={12}
                  decorative
                  interactive={false}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
