"use client";

import { ArrowUpRight } from "lucide-react";
import { ABOUT_INTRO } from "@/data/about";
import { AboutPhotoCollage } from "@/components/about/AboutPhotoCollage";
import { PaperCard } from "@/components/scrapbook/PaperCard";
import { CinematicVideo } from "@/components/media/CinematicVideo";
import { InteractiveSticker } from "@/components/stickers/InteractiveSticker";
import { FloatingSticker } from "@/components/stickers/FloatingSticker";
import { SectionHeading } from "@/components/typography/SectionHeading";
import { AnimatedAnnotation } from "@/components/typography/AnimatedAnnotation";

export interface AboutIntroductionProps {
  primaryPhotoSrc?: string;
  secondaryPhotoSrc?: string;
  tertiaryPhotoSrc?: string;
  resumeHref?: string;
}

export function AboutIntroduction({
  primaryPhotoSrc,
  secondaryPhotoSrc,
  tertiaryPhotoSrc,
}: AboutIntroductionProps) {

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
      <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
        {/* LEFT: 3-Photo Editorial Collage on Cardboard Backing + Handwritten Annotations */}
        <div className="relative flex w-full flex-col items-center lg:col-span-5">
          <div className="relative w-full">
            <div
              aria-hidden="true"
              className="paper-grain pointer-events-none absolute -inset-3 hidden rotate-2 overflow-hidden rounded-[var(--radius-lg)] border-2 border-[#BFA47D] bg-[#DFC9A6] shadow-[var(--shadow-sticker)] lg:block"
            >
              <CinematicVideo
                src="/assets/videos/about-workspace-loop.mp4"
                poster="/assets/videos/about-workspace-loop-poster.png"
                alt="Warm editorial studio sunlight texture"
                className="h-full w-full opacity-30 mix-blend-multiply"
              />
            </div>

            <AboutPhotoCollage
              primaryPhotoSrc={primaryPhotoSrc}
              secondaryPhotoSrc={secondaryPhotoSrc}
              tertiaryPhotoSrc={tertiaryPhotoSrc}
            />

            {/* Extra Playful Stickers Pinned Around the Cardboard */}
            <div className="absolute -right-4 -top-3 z-30 hidden sm:block">
              <InteractiveSticker
                id="camera"
                width={68}
                rotation={12}
                hoverLabel="SNAPS"
                decorative
              />
            </div>

            <div className="absolute -left-5 top-1/3 z-30 hidden sm:block">
              <InteractiveSticker
                id="headphones"
                width={66}
                rotation={-12}
                hoverLabel="MUSIC ON"
                decorative
              />
            </div>

            <div className="absolute right-4 top-1/3 z-30 hidden sm:block">
              <InteractiveSticker
                id="rocket"
                width={64}
                rotation={14}
                hoverLabel="SHIPPING"
                decorative
              />
            </div>

            <div className="absolute -bottom-3 right-2 z-30 hidden sm:block">
              <InteractiveSticker
                id="gaming-controller"
                width={74}
                rotation={-8}
                hoverLabel="PLAYER ONE"
                decorative
              />
            </div>

            <div className="pointer-events-none absolute -left-3 bottom-16 z-30 hidden sm:block">
              <FloatingSticker
                id="yellow-star"
                width={48}
                rotation={-10}
                floatY={4}
                floatDuration={5.2}
                decorative
              />
            </div>
          </div>

          {/* Handwritten Annotations Cluster */}
          <div className="relative z-10 mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 lg:justify-start">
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

        {/* RIGHT: Bio PaperCard + Beyond the Code + What's Next & Profiles */}
        <div className="flex h-full flex-col justify-between gap-6 lg:col-span-7">
          <PaperCard variant="paper" rotation={-0.4} withTape>
            <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--accent-cobalt)]">
              {ABOUT_INTRO.storyLabel}
            </p>
            <div className="space-y-3.5 text-base leading-relaxed text-[var(--text-secondary)] sm:text-[1.02rem]">
              {ABOUT_INTRO.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </PaperCard>

          {/* Beyond the Code & Closing Note */}
          <PaperCard variant="cream" rotation={0.5}>
            <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--text-charcoal)]">
              {ABOUT_INTRO.beyondCode.title}
            </p>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[0.98rem]">
              {ABOUT_INTRO.beyondCode.body}
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-3">
              <span className="font-display text-xs font-bold uppercase tracking-[0.06em] text-[var(--text-charcoal)]">
                {ABOUT_INTRO.beyondCode.closing}
              </span>
              <span className="font-handwritten text-lg text-[var(--accent-cobalt)]">
                {ABOUT_INTRO.beyondCode.signature}
              </span>
            </div>
          </PaperCard>

          {/* What's Next & Coding Profiles */}
          <PaperCard variant="paper" rotation={-0.3}>
            <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--accent-cobalt)]">
              {ABOUT_INTRO.whatsNext.title}
            </p>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[0.98rem]">
              {ABOUT_INTRO.whatsNext.body}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[var(--border-hairline)] pt-3.5">
              {ABOUT_INTRO.whatsNext.profiles.map((profile) => (
                <a
                  key={profile.label}
                  href={profile.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${profile.label} profile (opens in new tab)`}
                  className="inline-flex items-center gap-1 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-cream)] px-3 py-1 text-xs font-semibold text-[var(--text-charcoal)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--accent-yellow)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-cobalt)]"
                >
                  <span>{profile.label}</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              ))}
            </div>
          </PaperCard>
        </div>
      </div>
    </div>
  );
}
