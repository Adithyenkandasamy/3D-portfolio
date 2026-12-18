"use client";

import { motion } from "framer-motion";
import { ExternalLink, Film, Ticket } from "lucide-react";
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
  const visibleFilms = films.slice(0, 8);

  return (
    <div
      className="relative flex h-full w-full flex-col rounded-[10px] border border-[#2C1C11] p-2 shadow-[0_12px_24px_rgba(32,32,32,0.16)]"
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

      {/* Recessed Mini Box Interior */}
      <div
        className="relative flex flex-1 flex-col justify-between gap-2 overflow-hidden rounded-[5px] border border-black/50 bg-[#1F1712] p-2.5 shadow-[inset_0_8px_18px_rgba(0,0,0,0.72)]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 35%, rgba(92, 63, 42, 0.25) 0%, rgba(22, 15, 11, 0.94) 85%)",
        }}
      >
        <div className="flex items-center justify-between gap-1.5">
          <span className="inline-flex items-center gap-1 text-[9px] font-bold uppercase tracking-[0.12em] text-[#E6D2B5]">
            <Film className="h-3 w-3 text-[#E6A15C]" aria-hidden="true" />
            <span>FILMS ({films.length})</span>
          </span>

          <a
            href={LETTERBOXD_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Letterboxd Profile (opens in new tab)"
            className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/10 px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.08em] text-[#F5EDE0] transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-yellow)]"
          >
            <Ticket className="h-2.5 w-2.5" aria-hidden="true" />
            <span>All</span>
            <ExternalLink className="h-2 w-2" aria-hidden="true" />
          </a>
        </div>

        {/* Clean Non-Scrolling Grid of Small Separated Movie Prints */}
        {visibleFilms.length > 0 ? (
          <div className="my-auto grid grid-cols-4 gap-1.5">
            {visibleFilms.map((film, idx) => (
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
                        y: -4,
                        scale: 1.07,
                        rotate: 0,
                        zIndex: 15,
                        transition: SPRING_PLAYFUL,
                      }
                }
                transition={reducedMotion ? { duration: 0.1 } : SPRING_PLAYFUL}
                className="group relative flex flex-col rounded-[2px] bg-[#FAF6EE] p-0.5 pb-1 shadow-[0_4px_10px_rgba(0,0,0,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-yellow)]"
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
                    <div className="flex h-full w-full items-center justify-center p-0.5 text-center text-[8px] text-white/75">
                      {film.title}
                    </div>
                  )}
                </div>
              </motion.a>
            ))}
          </div>
        ) : (
          <div className="flex items-center justify-center rounded-[4px] border border-dashed border-white/15 bg-black/25 px-2 py-3 text-center text-[10px] text-[#D8C5AE]">
            Watched films on Letterboxd
          </div>
        )}
      </div>
    </div>
  );
}
