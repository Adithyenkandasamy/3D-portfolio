"use client";

import { motion } from "framer-motion";
import { ArrowRight, ExternalLink, Film, Ticket } from "lucide-react";
import {
  LETTERBOXD_PROFILE_URL,
  type LetterboxdFilm,
} from "@/lib/letterboxd";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SPRING_PLAYFUL } from "@/lib/motion";

export interface LetterboxdStripProps {
  films: LetterboxdFilm[];
}

export function LetterboxdStrip({ films }: LetterboxdStripProps) {
  const reducedMotion = useReducedMotion();

  return (
    <div className="rounded-[var(--radius-md)] border border-[var(--border-hairline)] bg-[var(--bg-paper)] p-5 shadow-[var(--shadow-paper)] sm:p-6">
      {/* Cinema Ticket Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-dashed border-[var(--border-strong)] pb-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--text-charcoal)] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--bg-paper)]">
              <Film className="h-3 w-3" aria-hidden="true" />
              <span>OFF THE CLOCK — WATCHED FILMS</span>
            </span>
            <span className="font-handwritten text-lg text-[var(--accent-cobalt)]">
              cinema between commits
            </span>
          </div>
          <p className="text-sm text-[var(--text-secondary)]">
            A little cinema, between the code and the commits.
          </p>
        </div>

        <a
          href={LETTERBOXD_PROFILE_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Watched Films on Letterboxd (opens in new tab)"
          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-cream)] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.09em] text-[var(--text-charcoal)] transition-colors hover:bg-[var(--accent-yellow)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
        >
          <Ticket className="h-3.5 w-3.5" aria-hidden="true" />
          <span>WATCHED FILMS</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>

      {/* Horizontal Film Strip (Scrolls internally on mobile, never overflows page) */}
      {films.length > 0 ? (
        <div className="mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 lg:grid lg:grid-cols-6 lg:overflow-visible lg:pb-0">
          {films.map((film, idx) => (
            <motion.a
              key={film.id}
              href={film.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${film.title}${film.year ? ` (${film.year})` : ""} on Letterboxd`}
              whileHover={
                reducedMotion
                  ? undefined
                  : {
                      y: -5,
                      rotate: idx % 2 === 0 ? -1.2 : 1.2,
                      transition: SPRING_PLAYFUL,
                    }
              }
              className="group relative flex w-[150px] shrink-0 snap-start flex-col gap-2 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-cream)] p-2 shadow-[var(--shadow-paper)] transition-shadow hover:shadow-[var(--shadow-sticker)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)] lg:w-auto"
            >
              {/* Film-frame perforations accent */}
              <div
                aria-hidden="true"
                className="flex justify-between px-1 opacity-35"
              >
                <span className="h-1 w-2.5 rounded-sm bg-[var(--text-charcoal)]" />
                <span className="h-1 w-2.5 rounded-sm bg-[var(--text-charcoal)]" />
                <span className="h-1 w-2.5 rounded-sm bg-[var(--text-charcoal)]" />
              </div>

              <div className="relative aspect-[2/3] w-full overflow-hidden rounded-[3px] bg-[#1B1D20]">
                {film.posterUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={film.posterUrl}
                    alt={`${film.title} poster`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center p-2 text-center text-xs text-white/70">
                    {film.title}
                  </div>
                )}
              </div>

              <div className="space-y-0.5 px-0.5">
                <p className="font-display truncate text-xs font-bold text-[var(--text-charcoal)]">
                  {film.title}
                </p>
                <div className="flex items-center justify-between gap-1 text-[10px] font-medium text-[var(--text-secondary)]">
                  <span>{film.year ?? "Film"}</span>
                  {film.rating && (
                    <span className="text-[var(--accent-coral)]">
                      {film.rating}
                    </span>
                  )}
                </div>
                {film.note && (
                  <p className="line-clamp-2 pt-0.5 text-[10px] leading-snug text-[var(--text-secondary)]">
                    {film.note}
                  </p>
                )}
              </div>
            </motion.a>
          ))}
        </div>
      ) : (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius-sm)] border border-dashed border-[var(--border-strong)] bg-[var(--bg-cream)]/70 px-4 py-3 text-xs text-[var(--text-secondary)]">
          <span>Recent watched films are hosted on Letterboxd.</span>
          <a
            href={LETTERBOXD_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-bold text-[var(--text-charcoal)] underline underline-offset-2 hover:text-[var(--accent-cobalt)]"
          >
            <span>Open Letterboxd Profile</span>
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      )}
    </div>
  );
}
