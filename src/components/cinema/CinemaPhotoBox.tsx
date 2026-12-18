"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Film,
  Shuffle,
  Ticket,
} from "lucide-react";
import {
  LETTERBOXD_PROFILE_URL,
  type LetterboxdFilm,
} from "@/lib/letterboxd";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SPRING_PLAYFUL } from "@/lib/motion";
import { PaperCard } from "@/components/scrapbook/PaperCard";
import { EditorialLabel } from "@/components/typography/EditorialLabel";

export interface CinemaPhotoBoxProps {
  films: LetterboxdFilm[];
}

const PHOTO_SCATTER_PRESETS = [
  { rotate: -6, offsetY: 4, offsetX: -2 },
  { rotate: 4.5, offsetY: -5, offsetX: 2 },
  { rotate: -3.5, offsetY: 6, offsetX: 1 },
  { rotate: 5.5, offsetY: -3, offsetX: -2 },
  { rotate: -4.5, offsetY: 3, offsetX: 2 },
  { rotate: 3, offsetY: -4, offsetX: -1 },
] as const;

export function CinemaPhotoBox({ films }: CinemaPhotoBoxProps) {
  const reducedMotion = useReducedMotion();
  const [selectedIndex, setSelectedIndex] = useState(0);

  if (films.length === 0) {
    return (
      <div className="rounded-[var(--radius-md)] border border-dashed border-[var(--border-strong)] bg-[var(--bg-paper)] p-6 shadow-[var(--shadow-paper)]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="font-display text-lg font-bold text-[var(--text-charcoal)]">
              Cinema Photo Box
            </p>
            <p className="text-sm text-[var(--text-secondary)]">
              Recent watched films are hosted on Letterboxd.
            </p>
          </div>
          <a
            href={LETTERBOXD_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--text-charcoal)] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.09em] text-[var(--bg-paper)] transition-colors hover:bg-[var(--accent-cobalt)]"
          >
            <Ticket className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Open Letterboxd Profile</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    );
  }

  const safeIndex = Math.min(selectedIndex, films.length - 1);
  const activeFilm = films[safeIndex];

  const handlePrev = () => {
    setSelectedIndex((prev) => (prev - 1 + films.length) % films.length);
  };

  const handleNext = () => {
    setSelectedIndex((prev) => (prev + 1) % films.length);
  };

  return (
    <div className="grid items-center gap-8 lg:grid-cols-12">
      {/* Left: Tactile Wooden Keepsake Photo Box */}
      <div className="lg:col-span-7">
        <div
          className="relative rounded-[12px] border border-[#2C1C11] p-3 shadow-[0_20px_42px_rgba(32,32,32,0.18)] sm:p-4"
          style={{
            background:
              "linear-gradient(145deg, #6B4A31 0%, #4E3422 45%, #3A2517 100%)",
          }}
        >
          {/* Wooden Box Rim Highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-1.5 rounded-[8px] border border-white/10"
          />

          {/* Recessed Dark Interior Box */}
          <div
            className="relative overflow-hidden rounded-[6px] border border-black/50 bg-[#1F1712] p-4 shadow-[inset_0_14px_32px_rgba(0,0,0,0.72)] sm:p-6"
            style={{
              backgroundImage:
                "radial-gradient(circle at 50% 35%, rgba(92, 63, 42, 0.22) 0%, rgba(22, 15, 11, 0.94) 85%)",
            }}
          >
            {/* Box Top Bar */}
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-[3px] border border-[#D4B483]/35 bg-[#2D2017]/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#E6D2B5]">
                <Film className="h-3 w-3 text-[#E6A15C]" aria-hidden="true" />
                <span>KEEPSAKE PHOTO BOX · {films.length} PRINTS</span>
              </span>

              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-[#F5EDE0] transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-yellow)]"
              >
                <Shuffle className="h-3 w-3" aria-hidden="true" />
                <span>Next Print</span>
              </button>
            </div>

            {/* Scattered Polaroid Prints Inside Box */}
            <div className="grid grid-cols-2 gap-3.5 py-2 sm:grid-cols-3 sm:gap-5 sm:py-3">
              {films.map((film, idx) => {
                const preset =
                  PHOTO_SCATTER_PRESETS[idx % PHOTO_SCATTER_PRESETS.length];
                const isSelected = idx === safeIndex;

                return (
                  <motion.button
                    key={film.id}
                    type="button"
                    onClick={() => setSelectedIndex(idx)}
                    aria-pressed={isSelected}
                    aria-label={`Select ${film.title}${film.year ? ` (${film.year})` : ""} photo print`}
                    initial={false}
                    animate={
                      reducedMotion
                        ? {
                            rotate: isSelected ? 0 : preset.rotate * 0.4,
                            scale: isSelected ? 1.03 : 1,
                          }
                        : {
                            rotate: isSelected ? 0 : preset.rotate,
                            y: isSelected ? -8 : preset.offsetY,
                            x: isSelected ? 0 : preset.offsetX,
                            scale: isSelected ? 1.06 : 1,
                          }
                    }
                    whileHover={
                      reducedMotion
                        ? undefined
                        : {
                            y: -10,
                            scale: 1.08,
                            rotate: 0,
                            transition: SPRING_PLAYFUL,
                          }
                    }
                    transition={
                      reducedMotion ? { duration: 0.1 } : SPRING_PLAYFUL
                    }
                    style={{ zIndex: isSelected ? 20 : idx + 1 }}
                    className={`group relative flex flex-col rounded-[3px] bg-[#FAF6EE] p-1.5 pb-3 text-left shadow-[0_10px_22px_rgba(0,0,0,0.55)] transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-yellow)] sm:p-2 sm:pb-4 ${
                      isSelected
                        ? "ring-2 ring-[var(--accent-yellow)] shadow-[0_16px_30px_rgba(0,0,0,0.72)]"
                        : "hover:shadow-[0_16px_28px_rgba(0,0,0,0.68)]"
                    }`}
                  >
                    {/* Tiny Masking Tape on Selected Print */}
                    {isSelected && (
                      <span
                        aria-hidden="true"
                        className="absolute -top-2 left-1/2 h-3.5 w-10 -translate-x-1/2 rotate-1 rounded-[1px] bg-[#E8DFC5]/90 shadow-xs"
                      />
                    )}

                    <div className="relative aspect-[2/3] w-full overflow-hidden rounded-[2px] bg-[#16181B]">
                      {film.posterUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={film.posterUrl}
                          alt={`${film.title} poster print`}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center p-2 text-center text-[11px] font-medium text-white/75">
                          {film.title}
                        </div>
                      )}
                    </div>

                    <div className="mt-1.5 px-0.5">
                      <p className="font-display truncate text-[11px] font-bold text-[#202020] sm:text-xs">
                        {film.title}
                      </p>
                      <div className="flex items-center justify-between text-[10px] text-[#66615B]">
                        <span>{film.year ?? "Film"}</span>
                        {film.rating && (
                          <span className="font-semibold text-[#C85A3F]">
                            {film.rating}
                          </span>
                        )}
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </div>

            <p className="mt-3 text-center font-handwritten text-base text-[#D8C5AE]/85">
              click any print in the box to inspect it
            </p>
          </div>
        </div>
      </div>

      {/* Right: Selected Photo Print Details */}
      <div className="lg:col-span-5">
        <PaperCard
          variant="paper"
          rotation={0.6}
          withTape
          className="flex flex-col gap-5 p-6 sm:p-7"
        >
          <div className="flex items-center justify-between gap-2">
            <EditorialLabel accent="coral">
              PRINT {String(safeIndex + 1).padStart(2, "0")} /{" "}
              {String(films.length).padStart(2, "0")}
            </EditorialLabel>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous film print"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-cream)] text-[var(--text-charcoal)] transition-colors hover:bg-[var(--accent-yellow)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next film print"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-cream)] text-[var(--text-charcoal)] transition-colors hover:bg-[var(--accent-yellow)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
              >
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="flex gap-4 sm:gap-5">
            <div className="relative aspect-[2/3] w-28 shrink-0 overflow-hidden rounded-[4px] border border-[var(--border-hairline)] bg-[#1B1D20] shadow-[var(--shadow-paper)] sm:w-32">
              {activeFilm.posterUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={activeFilm.posterUrl}
                  alt={`${activeFilm.title} poster`}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center p-2 text-center text-xs text-white/70">
                  {activeFilm.title}
                </div>
              )}
            </div>

            <div className="flex min-w-0 flex-1 flex-col justify-between gap-2">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                  {activeFilm.year ?? "Watched Film"}
                </p>
                <h3 className="font-display mt-1 text-xl font-bold leading-tight text-[var(--text-charcoal)] sm:text-2xl">
                  {activeFilm.title}
                </h3>
                {activeFilm.rating && (
                  <p className="mt-1.5 text-sm font-semibold tracking-wide text-[var(--accent-coral)]">
                    {activeFilm.rating}
                  </p>
                )}
              </div>

              {activeFilm.note && (
                <p className="rounded-[var(--radius-sm)] border border-dashed border-[var(--border-strong)] bg-[var(--bg-cream)]/70 p-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  “{activeFilm.note}”
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-4">
            <a
              href={activeFilm.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--text-charcoal)] px-4 py-2 text-xs font-bold uppercase tracking-[0.09em] text-[var(--bg-paper)] transition-colors hover:bg-[var(--accent-cobalt)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
            >
              <span>View on Letterboxd</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <a
              href={LETTERBOXD_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.09em] text-[var(--text-secondary)] underline underline-offset-4 transition-colors hover:text-[var(--text-charcoal)]"
            >
              <Ticket className="h-3.5 w-3.5" aria-hidden="true" />
              <span>All Films →</span>
            </a>
          </div>
        </PaperCard>
      </div>
    </div>
  );
}
