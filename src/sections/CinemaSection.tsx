"use client";

import { ArrowRight, Ticket } from "lucide-react";
import {
  LETTERBOXD_PROFILE_URL,
  type LetterboxdFilm,
} from "@/lib/letterboxd";
import { SectionHeading } from "@/components/typography/SectionHeading";
import { DecorativeArrow } from "@/components/scrapbook/DecorativeArrow";
import { InteractiveSticker } from "@/components/stickers/InteractiveSticker";
import { CinemaPhotoBox } from "@/components/cinema/CinemaPhotoBox";

export interface CinemaSectionProps {
  films: LetterboxdFilm[];
}

export function CinemaSection({ films }: CinemaSectionProps) {
  return (
    <section
      id="off-from-code"
      data-section-mood="cinema"
      aria-label="Off From Code — Watched Films"
      className="scroll-mt-20 overflow-x-clip border-b border-[var(--border-hairline)] py-[var(--section-py)]"
    >
      <div className="flex w-full flex-col gap-10 px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <SectionHeading
              label="OFF FROM CODE — 006"
              labelAccent="coral"
              title="OFF THE CLOCK."
              subtitle="A little cinema, between the code and the commits."
              withUnderline
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start lg:self-end">
            <span className="font-handwritten text-xl text-[var(--accent-cobalt)]">
              cinema between commits
            </span>
            <DecorativeArrow variant="curved" width={48} rotation={10} />
            <InteractiveSticker
              id="camera"
              width={60}
              rotation={-6}
              hoverLabel="WATCHED FILMS"
            />
            <a
              href={LETTERBOXD_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Watched Films on Letterboxd (opens in new tab)"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-paper)] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.09em] text-[var(--text-charcoal)] shadow-[var(--shadow-paper)] transition-colors hover:bg-[var(--accent-yellow)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
            >
              <Ticket className="h-3.5 w-3.5" aria-hidden="true" />
              <span>WATCHED FILMS</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Wooden Keepsake Photo Box */}
        <CinemaPhotoBox films={films} />
      </div>
    </section>
  );
}
