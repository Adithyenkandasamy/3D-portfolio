"use client";

import { AboutIntroduction } from "@/components/about/AboutIntroduction";
import { AboutBuilder } from "@/components/about/AboutBuilder";
import { AboutInterests } from "@/components/about/AboutInterests";

export interface AboutSectionProps {
  primaryPhotoSrc?: string;
  secondaryPhotoSrc?: string;
  tertiaryPhotoSrc?: string;
  resumeHref?: string;
}

export function AboutSection({
  primaryPhotoSrc,
  secondaryPhotoSrc,
  tertiaryPhotoSrc,
  resumeHref,
}: AboutSectionProps) {
  return (
    <section
      id="about"
      data-section-mood="about"
      aria-label="About Adithyen"
      className="scroll-mt-20 overflow-x-clip border-b border-[var(--border-hairline)] py-[var(--section-py)]"
    >
      <div className="flex w-full flex-col gap-16 px-5 sm:px-8 lg:gap-24 lg:px-12 xl:px-16">
        <AboutIntroduction
          primaryPhotoSrc={primaryPhotoSrc}
          secondaryPhotoSrc={secondaryPhotoSrc}
          tertiaryPhotoSrc={tertiaryPhotoSrc}
          resumeHref={resumeHref}
        />

        <AboutBuilder />

        <AboutInterests />
      </div>
    </section>
  );
}
