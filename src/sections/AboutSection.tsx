"use client";

import { AboutIntroduction } from "@/components/about/AboutIntroduction";
import { AboutBuilder } from "@/components/about/AboutBuilder";
import { AboutJourney } from "@/components/about/AboutJourney";
import { AboutInterests } from "@/components/about/AboutInterests";
import { Testimonials } from "@/components/about/Testimonials";

export interface AboutSectionProps {
  primaryPhotoSrc?: string;
  secondaryPhotoSrc?: string;
  tertiaryPhotoSrc?: string;
  resumeHref?: string;
}

export function AboutSection({
  primaryPhotoSrc,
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
          resumeHref={resumeHref}
        />

        <AboutBuilder />

        <AboutJourney />

        <AboutInterests />

        <Testimonials />
      </div>
    </section>
  );
}
