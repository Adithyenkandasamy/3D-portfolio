"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ExternalLink, Lock } from "lucide-react";
import type { FeaturedBuildItem } from "@/data/featuredBuilds";
import { PaperCard } from "@/components/scrapbook/PaperCard";
import { Sticker } from "@/components/stickers/Sticker";
import { EditorialLabel } from "@/components/typography/EditorialLabel";
import { GitHubIcon } from "@/components/ui/GitHubIcon";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { EASE_EDITORIAL, SPRING_PLAYFUL } from "@/lib/motion";

export interface FeaturedBuildsShowcaseProps {
  builds: FeaturedBuildItem[];
}

function BuildCard({
  build,
  total,
  index,
  onInView,
}: {
  build: FeaturedBuildItem;
  total: number;
  index: number;
  onInView: (idx: number) => void;
}) {
  const reducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            onInView(index);
          }
        }
      },
      { rootMargin: "-25% 0px -45% 0px", threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [index, onInView]);

  const counter = `${build.number} / ${String(total).padStart(2, "0")}`;

  return (
    <motion.article
      ref={cardRef}
      id={`build-${build.id}`}
      aria-label={`${build.number} ${build.name}`}
      initial={reducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={
        reducedMotion
          ? { duration: 0 }
          : { duration: 0.5, ease: EASE_EDITORIAL }
      }
      className="scroll-mt-28"
    >
      <PaperCard
        variant={index % 2 === 0 ? "paper" : "cream"}
        rotation={index % 2 === 0 ? -0.35 : 0.35}
        withTape
        className="relative overflow-hidden p-6 shadow-[var(--shadow-sticker)] transition-colors duration-500 sm:p-8 lg:p-10"
      >
        {/* Subtle per-project tint wash */}
        <div
          aria-hidden="true"
          style={{ backgroundColor: build.bgTint }}
          className="pointer-events-none absolute inset-0 z-0"
        />

        <div className="relative z-10 space-y-6">
          {/* Top Metadata Row */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-display rounded-full border border-[var(--border-strong)] bg-[var(--bg-paper)] px-3.5 py-1 text-xs font-bold tracking-[0.14em] text-[var(--text-charcoal)]">
                {counter}
              </span>
              <EditorialLabel accent={build.accent}>
                {build.category}
              </EditorialLabel>
              <EditorialLabel accent="neutral">
                {build.statusLabel}
              </EditorialLabel>
            </div>

            <div className="flex items-center gap-3">
              <span className="font-handwritten hidden text-lg text-[var(--text-secondary)] sm:inline">
                {build.annotation}
              </span>
              <Sticker
                id={build.stickerId}
                width={54}
                rotation={index % 2 === 0 ? -8 : 8}
                decorative
                interactive={false}
              />
            </div>
          </div>

          {/* Project Title & Purpose */}
          <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
            <div className="space-y-2.5 lg:col-span-7">
              <h3 className="font-display text-2xl font-bold tracking-tight text-[var(--text-charcoal)] sm:text-3xl lg:text-4xl">
                {build.name}
              </h3>
              <p className="text-sm font-medium leading-relaxed text-[var(--text-charcoal)] sm:text-base">
                {build.purpose}
              </p>
            </div>

            <div className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-paper)]/85 p-4 lg:col-span-5">
              <p className="mb-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--accent-cobalt)]">
                Adithyen&apos;s Contribution
              </p>
              <p className="text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                {build.contribution}
              </p>
            </div>
          </div>

          {/* Animated Working-Process Diagram */}
          <div className="rounded-[var(--radius-md)] border border-[var(--border-hairline)] bg-[var(--bg-paper)]/90 p-4 sm:p-5">
            <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--text-secondary)]">
              Working Process &amp; Data Flow
            </p>
            <ol className="flex flex-wrap items-center gap-2 sm:gap-2.5">
              {build.processNodes.map((node, nIdx) => (
                <motion.li
                  key={node}
                  initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                  whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={
                    reducedMotion
                      ? { duration: 0 }
                      : { ...SPRING_PLAYFUL, delay: nIdx * 0.06 }
                  }
                  className="inline-flex items-center gap-2"
                >
                  <span className="inline-flex items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--bg-cream)] px-3 py-1.5 text-xs font-semibold text-[var(--text-charcoal)] shadow-[var(--shadow-paper)]">
                    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[var(--text-charcoal)] text-[9px] font-bold text-[var(--bg-paper)]">
                      {nIdx + 1}
                    </span>
                    <span>{node}</span>
                  </span>
                  {nIdx < build.processNodes.length - 1 && (
                    <ArrowRight
                      className="h-3.5 w-3.5 shrink-0 text-[var(--accent-cobalt)]"
                      aria-hidden="true"
                    />
                  )}
                </motion.li>
              ))}
            </ol>
          </div>

          {/* Verified Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            {build.isPrivate && build.privateNotice && (
              <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-[var(--border-strong)] bg-[var(--bg-cream)] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--text-secondary)]">
                <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{build.privateNotice}</span>
              </span>
            )}

            {build.caseStudyHref && (
              <Link
                href={build.caseStudyHref}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--text-charcoal)] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.08em] text-[var(--bg-paper)] shadow-[var(--shadow-paper)] transition-colors hover:bg-[var(--accent-cobalt)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-cobalt)]"
              >
                <span>Case Study</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            )}

            {build.githubUrl && (
              <a
                href={build.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${build.name} GitHub repository (opens in new tab)`}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-paper)] px-4 py-2.5 text-xs font-semibold text-[var(--text-charcoal)] transition-colors hover:bg-[var(--accent-yellow)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-cobalt)]"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
            )}

            {build.liveUrl && (
              <a
                href={build.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${build.name} live demo (opens in new tab)`}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-paper)] px-4 py-2.5 text-xs font-semibold text-[var(--text-charcoal)] transition-colors hover:bg-[var(--accent-yellow)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-cobalt)]"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Live Demo</span>
              </a>
            )}
          </div>
        </div>
      </PaperCard>
    </motion.article>
  );
}

export function FeaturedBuildsShowcase({ builds }: FeaturedBuildsShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (builds.length === 0) return null;

  return (
    <div className="space-y-8">
      {/* Live Counter & Quick Jump Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-paper)]/90 px-4 py-2.5 shadow-[var(--shadow-paper)]">
        <span className="font-display text-xs font-bold uppercase tracking-[0.14em] text-[var(--text-charcoal)]">
          Build {String(activeIndex + 1).padStart(2, "0")} /{" "}
          {String(builds.length).padStart(2, "0")}
        </span>

        <nav aria-label="Jump to featured build" className="flex flex-wrap gap-1.5">
          {builds.map((b, idx) => {
            const isCurrent = idx === activeIndex;
            return (
              <a
                key={b.id}
                href={`#build-${b.id}`}
                onClick={() => setActiveIndex(idx)}
                className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.08em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-cobalt)] ${
                  isCurrent
                    ? "bg-[var(--text-charcoal)] text-[var(--bg-paper)]"
                    : "bg-[var(--bg-cream)] text-[var(--text-secondary)] hover:text-[var(--text-charcoal)]"
                }`}
              >
                {b.number} · {b.name.split("—")[0].trim()}
              </a>
            );
          })}
        </nav>
      </div>

      {/* Vertical Editorial Sequence */}
      <div className="space-y-10 lg:space-y-12">
        {builds.map((build, idx) => (
          <BuildCard
            key={build.id}
            build={build}
            total={builds.length}
            index={idx}
            onInView={setActiveIndex}
          />
        ))}
      </div>
    </div>
  );
}
