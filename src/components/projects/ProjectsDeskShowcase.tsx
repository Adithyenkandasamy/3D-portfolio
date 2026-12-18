"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Monitor,
} from "lucide-react";
import type { Project } from "@/data/projects";
import { GitHubIcon } from "@/components/ui/GitHubIcon";
import { Sticker } from "@/components/stickers/Sticker";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { EASE_EDITORIAL } from "@/lib/motion";

export interface ProjectsDeskShowcaseProps {
  projects: Project[];
}

export function ProjectsDeskShowcase({ projects }: ProjectsDeskShowcaseProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const reducedMotion = useReducedMotion();

  if (projects.length === 0) return null;

  const active = projects[activeIdx] ?? projects[0];
  const primaryScreenshot = active.screenshots[0];
  const flatTech = active.technologies.flatMap((g) => g.items).slice(0, 6);

  const handlePrev = () =>
    setActiveIdx((prev) => (prev - 1 + projects.length) % projects.length);
  const handleNext = () =>
    setActiveIdx((prev) => (prev + 1) % projects.length);

  return (
    <div className="space-y-5">
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <Monitor
            className="h-4 w-4 text-[var(--accent-cobalt)]"
            aria-hidden="true"
          />
          <h3 className="font-display text-xl font-bold tracking-tight text-[var(--text-charcoal)] sm:text-2xl">
            ON THE DESK MONITOR.
          </h3>
        </div>
        <span className="font-handwritten text-lg text-[var(--text-secondary)] sm:text-xl">
          switch builds inside the setup
        </span>
      </div>

      {/* Desktop & Tablet: Realistic Spider-Man & Avengers Desk with Live Interactive Monitor */}
      <div className="relative hidden overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-hairline)] bg-[#1B1D20] shadow-[var(--shadow-sticker)] md:block">
        <div className="relative aspect-[16/9] w-full">
          <Image
            src="/assets/projects/avengers-spiderman-desk.webp"
            alt="Developer desk setup with Spider-Man bust, Avengers emblem, mechanical keyboard, and widescreen monitor"
            fill
            sizes="(max-width: 1280px) 92vw, 1360px"
            className="object-cover"
          />

          {/* Interactive Monitor Screen Overlay calibrated to bezel bounds */}
          <div
            style={{
              left: "25.15%",
              top: "13.23%",
              width: "49.70%",
              height: "51.32%",
            }}
            className="absolute z-10 flex flex-col overflow-hidden rounded-[4px] bg-[#111318] text-[#F5F0E8] shadow-inner"
          >
            {/* Monitor Top Bar */}
            <div className="flex shrink-0 items-center justify-between border-b border-white/10 bg-[#181B22] px-3 py-1.5">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#ED665B]" />
                <span className="h-2 w-2 rounded-full bg-[#F5DB79]" />
                <span className="h-2 w-2 rounded-full bg-[#A9B99A]" />
                <span className="ml-2 truncate font-mono text-[10px] text-white/60">
                  adithyen://projects/{active.slug}
                </span>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous project on monitor"
                  className="inline-flex h-5 w-5 items-center justify-center rounded bg-white/10 text-white/80 transition-colors hover:bg-[#4B69F0] hover:text-white"
                >
                  <ChevronLeft className="h-3 w-3" aria-hidden="true" />
                </button>
                <span className="px-1 font-mono text-[10px] text-white/70">
                  {activeIdx + 1}/{projects.length}
                </span>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next project on monitor"
                  className="inline-flex h-5 w-5 items-center justify-center rounded bg-white/10 text-white/80 transition-colors hover:bg-[#4B69F0] hover:text-white"
                >
                  <ChevronRight className="h-3 w-3" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Monitor Screen Content */}
            <div className="relative flex-1 overflow-hidden p-3 lg:p-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
                  className="grid h-full grid-cols-12 gap-3 lg:gap-4"
                >
                  {/* Left: Preview Visual */}
                  <div className="col-span-5 flex flex-col justify-center overflow-hidden rounded border border-white/10 bg-[#1A1D25] p-2">
                    {primaryScreenshot?.src ? (
                      <div className="relative h-full w-full overflow-hidden rounded-sm">
                        <Image
                          src={primaryScreenshot.src}
                          alt={primaryScreenshot.alt}
                          fill
                          sizes="28vw"
                          className="object-cover"
                        />
                      </div>
                    ) : (
                      <div className="flex h-full flex-col items-center justify-center gap-2 text-center">
                        <Sticker
                          id={active.stickerId}
                          width={72}
                          decorative
                          interactive={false}
                        />
                        <span className="font-mono text-[9px] uppercase tracking-wider text-white/50">
                          {active.category}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Right: Project Details */}
                  <div className="col-span-7 flex flex-col justify-between overflow-hidden">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded bg-[#4B69F0]/25 px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.12em] text-[#9BB0FF]">
                          {active.status} · {active.category}
                        </span>
                      </div>

                      <h4 className="font-display truncate text-sm font-bold text-white lg:text-lg">
                        {active.name}
                      </h4>
                      <p className="line-clamp-2 text-[11px] leading-snug text-white/75 lg:text-xs">
                        {active.tagline}
                      </p>
                      <p className="hidden line-clamp-2 text-[10px] leading-relaxed text-white/55 xl:block">
                        {active.solution}
                      </p>
                    </div>

                    <div className="space-y-2 pt-1">
                      <div className="flex flex-wrap gap-1">
                        {flatTech.map((t) => (
                          <span
                            key={t.name}
                            className="rounded border border-white/10 bg-white/5 px-1.5 py-0.5 text-[9px] font-medium text-white/80"
                          >
                            {t.name}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5">
                        <Link
                          href={`/projects/${active.slug}`}
                          className="inline-flex items-center gap-1 rounded-full bg-[#F5DB79] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.06em] text-[#141417] transition-colors hover:bg-white"
                        >
                          <span>Inspect</span>
                          <ArrowRight className="h-2.5 w-2.5" aria-hidden="true" />
                        </Link>
                        {active.githubUrl && (
                          <a
                            href={active.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-full border border-white/20 px-2 py-1 text-[10px] font-medium text-white/85 hover:bg-white/10"
                          >
                            <GitHubIcon className="h-2.5 w-2.5" />
                            <span>Code</span>
                          </a>
                        )}
                        {active.liveUrl && (
                          <a
                            href={active.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-full border border-white/20 px-2 py-1 text-[10px] font-medium text-white/85 hover:bg-white/10"
                          >
                            <ExternalLink
                              className="h-2.5 w-2.5"
                              aria-hidden="true"
                            />
                            <span>Live</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Subtle monitor glass reflection */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.04] via-transparent to-transparent"
              />
            </div>
          </div>
        </div>

        {/* Bottom Dock: Quick Project Switcher */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 border-t border-white/10 bg-[#14161A] px-4 py-2.5">
          {projects.map((p, idx) => {
            const isCurrent = idx === activeIdx;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.07em] transition-colors ${
                  isCurrent
                    ? "bg-[#ED665B] text-white"
                    : "bg-white/10 text-white/70 hover:bg-white/20 hover:text-white"
                }`}
              >
                0{idx + 1} · {p.name.split(" ")[0]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile Compact Monitor Card */}
      <div className="overflow-hidden rounded-[var(--radius-md)] border border-[#202020]/20 bg-[#14161A] text-[#F5F0E8] shadow-[var(--shadow-paper)] md:hidden">
        <div className="relative aspect-[16/9] w-full">
          <Image
            src="/assets/projects/avengers-spiderman-desk.webp"
            alt="Spider-Man and Avengers developer desk setup"
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="space-y-3 p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#9BB0FF]">
              {active.status} · {active.category}
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous project"
                className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-white"
              >
                <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <span className="px-1 text-xs font-bold">
                {activeIdx + 1}/{projects.length}
              </span>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next project"
                className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-white"
              >
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <h4 className="font-display text-lg font-bold text-white">
            {active.name}
          </h4>
          <p className="text-xs leading-relaxed text-white/75">
            {active.tagline}
          </p>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <Link
              href={`/projects/${active.slug}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#F5DB79] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.06em] text-[#141417]"
            >
              <span>Inspect Project</span>
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </Link>
            {active.githubUrl && (
              <a
                href={active.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-white/20 px-3 py-1.5 text-[11px] text-white"
              >
                <GitHubIcon className="h-3 w-3" />
                <span>Code</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
