"use client";

import { motion } from "framer-motion";
import { ExternalLink, Film, Ticket } from "lucide-react";
import {
  LETTERBOXD_PROFILE_URL,
  type LetterboxdFilm,
} from "@/lib/letterboxd";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SPRING_PLAYFUL } from "@/lib/motion";

export interface CinemaPhotoBoxProps {
  films: LetterboxdFilm[];
}

const PHOTO_SCATTER_PRESETS = [
  { rotate: -3.2, offsetY: 3 },
  { rotate: 2.8, offsetY: -4 },
  { rotate: -2.2, offsetY: 4 },
  { rotate: 3.4, offsetY: -3 },
  { rotate: -2.8, offsetY: 3 },
  { rotate: 2.4, offsetY: -4 },
] as const;

export function CinemaPhotoBox({ films }: CinemaPhotoBoxProps) {
  const reducedMotion = useReducedMotion();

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

  return (
    <div
      className="relative w-full rounded-[12px] border border-[#2C1C11] p-3 shadow-[0_20px_42px_rgba(32,32,32,0.18)] sm:p-4"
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

      {/* Recessed Horizontal Rectangular Box Interior */}
      <div
        className="relative overflow-hidden rounded-[6px] border border-black/50 bg-[#1F1712] p-4 shadow-[inset_0_14px_32px_rgba(0,0,0,0.72)] sm:px-6 sm:py-5"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 40%, rgba(92, 63, 42, 0.24) 0%, rgba(22, 15, 11, 0.94) 85%)",
        }}
      >
        {/* Box Header Label */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-[3px] border border-[#D4B483]/35 bg-[#2D2017]/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#E6D2B5]">
            <Film className="h-3 w-3 text-[#E6A15C]" aria-hidden="true" />
            <span>KEEPSAKE PHOTO BOX · {films.length} RECENT PRINTS</span>
          </span>

          <span className="font-handwritten text-base text-[#D8C5AE]/85">
            hover to lift · click to open on Letterboxd
          </span>
        </div>

        {/* Wide Left-to-Right Rectangular Grid of Scattered Polaroid Prints */}
        <div className="grid grid-cols-2 gap-3.5 py-1 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6 lg:gap-4">
          {films.map((film, idx) => {
            const preset =
              PHOTO_SCATTER_PRESETS[idx % PHOTO_SCATTER_PRESETS.length];

            return (
              <motion.a
                key={film.id}
                href={film.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${film.title}${film.year ? ` (${film.year})` : ""} on Letterboxd`}
                initial={false}
                animate={
                  reducedMotion
                    ? { rotate: preset.rotate * 0.4 }
                    : {
                        rotate: preset.rotate,
                        y: preset.offsetY,
                      }
                }
                whileHover={
                  reducedMotion
                    ? undefined
                    : {
                        y: -10,
                        scale: 1.05,
                        rotate: 0,
                        zIndex: 20,
                        transition: SPRING_PLAYFUL,
                      }
                }
                transition={reducedMotion ? { duration: 0.1 } : SPRING_PLAYFUL}
                className="group relative flex flex-col rounded-[3px] bg-[#FAF6EE] p-1.5 pb-2.5 text-left shadow-[0_10px_22px_rgba(0,0,0,0.55)] transition-shadow hover:shadow-[0_18px_32px_rgba(0,0,0,0.75)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-yellow)] sm:p-2 sm:pb-3"
              >
                <div className="relative aspect-[2/3] w-full overflow-hidden rounded-[2px] bg-[#16181B]">
                  {film.posterUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={film.posterUrl}
                      alt={`${film.title} poster print`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center p-2 text-center text-[11px] font-medium text-white/75">
                      {film.title}
                    </div>
                  )}
                </div>

                <div className="mt-2 space-y-0.5 px-0.5">
                  <p className="font-display truncate text-xs font-bold text-[#202020]">
                    {film.title}
                  </p>
                  <div className="flex items-center justify-between gap-1 text-[10px] text-[#66615B]">
                    <span>{film.year ?? "Film"}</span>
                    {film.rating && (
                      <span className="font-semibold text-[#C85A3F]">
                        {film.rating}
                      </span>
                    )}
                  </div>
                  {film.note && (
                    <p className="line-clamp-1 pt-0.5 text-[10px] italic text-[#77736D]">
                      “{film.note}”
                    </p>
                  )}
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </div>
  );
}
