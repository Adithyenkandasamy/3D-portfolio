"use client";

import { motion } from "framer-motion";
import { ExternalLink, Film, Stamp, Ticket } from "lucide-react";
import {
  LETTERBOXD_PROFILE_URL,
  type LetterboxdFilm,
} from "@/lib/letterboxd";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SPRING_PLAYFUL } from "@/lib/motion";

export interface CompactCinemaBoxProps {
  films: LetterboxdFilm[];
}

const MINI_ROTATIONS = [-3, 2.5, -2, 3] as const;

export function CompactCinemaBox({ films }: CompactCinemaBoxProps) {
  const reducedMotion = useReducedMotion();
  const previewFilms = films.slice(0, 4);

  return (
    <div
      className="relative flex h-full w-full flex-col rounded-[10px] border border-[#2C1C11] p-2.5 shadow-[0_14px_28px_rgba(32,32,32,0.16)]"
      style={{
        background:
          "linear-gradient(145deg, #6B4A31 0%, #4E3422 45%, #3A2517 100%)",
      }}
    >
      {/* Wooden Rim Highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-1 rounded-[7px] border border-white/10"
      />

      {/* Recessed Box Interior */}
      <div
        className="relative flex flex-1 flex-col justify-between gap-3 overflow-hidden rounded-[5px] border border-black/50 bg-[#1F1712] p-3.5 shadow-[inset_0_10px_24px_rgba(0,0,0,0.72)]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 35%, rgba(92, 63, 42, 0.25) 0%, rgba(22, 15, 11, 0.94) 85%)",
        }}
      >
        {/* Top Row: Rubber Stamp + Letterboxd Link */}
        <div className="flex flex-wrap items-start justify-between gap-2">
          {/* Tactile Rubber Stamp */}
          <div className="inline-flex -rotate-1 items-center gap-2 rounded-[4px] border-2 border-dashed border-[#E6A15C]/65 bg-[#2A1D15]/95 px-2.5 py-1.5 shadow-xs">
            <Stamp
              className="h-3.5 w-3.5 shrink-0 text-[#E6A15C]"
              aria-hidden="true"
            />
            <div className="leading-tight">
              <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-[#E6A15C]">
                OFF CODE · LOVES
              </p>
              <p className="text-[10px] font-semibold tracking-wide text-[#F5EDE0]">
                Cinema · Movies · Series · Anime · Music
              </p>
            </div>
          </div>

          <a
            href={LETTERBOXD_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Letterboxd Profile (opens in new tab)"
            className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.09em] text-[#F5EDE0] transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-yellow)]"
          >
            <Ticket className="h-3 w-3" aria-hidden="true" />
            <span>Letterboxd</span>
            <ExternalLink className="h-2.5 w-2.5" aria-hidden="true" />
          </a>
        </div>

        {/* Mini Scattered Movie Prints */}
        {previewFilms.length > 0 ? (
          <div className="grid grid-cols-4 gap-2 pt-1">
            {previewFilms.map((film, idx) => (
              <motion.a
                key={film.id}
                href={film.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${film.title}${film.year ? ` (${film.year})` : ""} on Letterboxd`}
                initial={false}
                animate={
                  reducedMotion
                    ? { rotate: MINI_ROTATIONS[idx % MINI_ROTATIONS.length] * 0.4 }
                    : { rotate: MINI_ROTATIONS[idx % MINI_ROTATIONS.length] }
                }
                whileHover={
                  reducedMotion
                    ? undefined
                    : {
                        y: -6,
                        scale: 1.07,
                        rotate: 0,
                        zIndex: 15,
                        transition: SPRING_PLAYFUL,
                      }
                }
                transition={reducedMotion ? { duration: 0.1 } : SPRING_PLAYFUL}
                className="group relative flex flex-col rounded-[2px] bg-[#FAF6EE] p-1 pb-1.5 shadow-[0_6px_14px_rgba(0,0,0,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-yellow)]"
              >
                <div className="relative aspect-[2/3] w-full overflow-hidden rounded-[1px] bg-[#16181B]">
                  {film.posterUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={film.posterUrl}
                      alt={`${film.title} poster`}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center p-1 text-center text-[9px] text-white/75">
                      {film.title}
                    </div>
                  )}
                </div>
                <p className="mt-1 truncate text-[9px] font-bold text-[#202020]">
                  {film.title}
                </p>
              </motion.a>
            ))}
          </div>
        ) : (
          <div className="flex items-center justify-between gap-2 rounded-[4px] border border-dashed border-white/15 bg-black/25 px-3 py-2.5 text-[11px] text-[#D8C5AE]">
            <span className="inline-flex items-center gap-1.5">
              <Film className="h-3.5 w-3.5 text-[#E6A15C]" aria-hidden="true" />
              <span>Watched films log on Letterboxd</span>
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
