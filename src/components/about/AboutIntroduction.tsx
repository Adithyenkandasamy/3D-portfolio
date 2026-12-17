"use client";

import { ABOUT_INTRO } from "@/data/about";
import { AboutPhotoCollage } from "@/components/about/AboutPhotoCollage";
import { PaperCard } from "@/components/scrapbook/PaperCard";
import { DecorativeArrow } from "@/components/scrapbook/DecorativeArrow";
import { CinematicVideo } from "@/components/media/CinematicVideo";
import { InteractiveSticker } from "@/components/stickers/InteractiveSticker";
import { FloatingSticker } from "@/components/stickers/FloatingSticker";
import { Sticker } from "@/components/stickers/Sticker";
import { SectionHeading } from "@/components/typography/SectionHeading";
import { AnimatedAnnotation } from "@/components/typography/AnimatedAnnotation";
import { StickerMusicPlayer } from "@/components/music/StickerMusicPlayer";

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
      <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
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

        {/* RIGHT: Bio PaperCard + Music + Annotation */}
        <div className="flex flex-col gap-6 lg:col-span-7">
          <PaperCard variant="paper" rotation={-0.4} withTape>
            <div className="space-y-4 text-base leading-relaxed text-[var(--text-secondary)] sm:text-[1.0625rem]">
              {ABOUT_INTRO.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </PaperCard>

          {/* Collectible Music Sticker + Annotation */}
          <div className="flex flex-wrap items-center gap-5 pt-1">
            <StickerMusicPlayer />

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
  );
}
