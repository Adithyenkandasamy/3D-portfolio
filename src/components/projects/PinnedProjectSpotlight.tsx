"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ExternalLink, Lock } from "lucide-react";
import type { FeaturedBuildItem } from "@/data/featuredBuilds";
import { PaperCard } from "@/components/scrapbook/PaperCard";
import { Sticker } from "@/components/stickers/Sticker";
import { EditorialLabel } from "@/components/typography/EditorialLabel";
import { GitHubIcon } from "@/components/ui/GitHubIcon";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export interface PinnedProjectSpotlightProps {
  builds: FeaturedBuildItem[];
}

function BuildPosterCard({
  build,
  index,
  total,
}: {
  build: FeaturedBuildItem;
  index: number;
  total: number;
}) {
  const isReversed = index % 2 === 1;
  const counter = `${build.number} / ${String(total).padStart(2, "0")}`;

  return (
    <PaperCard
      variant={index % 2 === 0 ? "paper" : "cream"}
      rotation={index % 2 === 0 ? -0.45 : 0.45}
      withTape
      className="relative overflow-hidden p-6 shadow-[var(--shadow-sticker)] sm:p-8 lg:p-10"
    >
      {/* Subtle per-project tint wash */}
      <div
        aria-hidden="true"
        style={{ backgroundColor: build.bgTint }}
        className="pointer-events-none absolute inset-0 z-0"
      />

      {/* Paper-clip pin holding the stacked poster */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-4 left-5 z-20 hidden sm:block"
      >
        <Sticker
          id="paper-clip"
          width={46}
          rotation={index % 2 === 0 ? -14 : 14}
          decorative
          interactive={false}
        />
      </div>

      <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Process Flow & Contribution Column */}
        <div
          className={`flex flex-col gap-4 lg:col-span-6 ${
            isReversed ? "lg:order-2" : "lg:order-1"
          }`}
        >
          <div className="rounded-[var(--radius-md)] border border-[var(--border-hairline)] bg-[var(--bg-paper)]/90 p-4 sm:p-5">
            <div className="mb-3 flex items-center justify-between gap-2">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                Working Process &amp; Flow
              </p>
              <span className="font-handwritten text-base text-[var(--text-secondary)]">
                {build.annotation}
              </span>
            </div>

            <ol className="flex flex-wrap items-center gap-2">
              {build.processNodes.map((node, nIdx) => (
                <li key={node} className="inline-flex items-center gap-2">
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
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-paper)]/85 p-4">
            <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--accent-cobalt)]">
              Adithyen&apos;s Contribution
            </p>
            <p className="text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
              {build.contribution}
            </p>
          </div>
        </div>

        {/* Editorial Content Column */}
        <div
          className={`flex flex-col gap-5 lg:col-span-6 ${
            isReversed ? "lg:order-1" : "lg:order-2"
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-display rounded-full border border-[var(--border-strong)] bg-[var(--bg-paper)] px-3 py-1 text-xs font-bold tracking-[0.14em] text-[var(--text-charcoal)]">
                {counter}
              </span>
              <EditorialLabel accent={build.accent}>
                {build.category}
              </EditorialLabel>
              <EditorialLabel accent="neutral">
                {build.statusLabel}
              </EditorialLabel>
            </div>

            <Sticker
              id={build.stickerId}
              width={54}
              rotation={index % 2 === 0 ? -6 : 6}
              decorative
              interactive={false}
            />
          </div>

          <div className="space-y-2">
            <h3 className="font-display text-2xl font-bold tracking-tight text-[var(--text-charcoal)] sm:text-3xl lg:text-4xl">
              {build.name}
            </h3>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {build.purpose}
            </p>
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
      </div>
    </PaperCard>
  );
}

export function PinnedProjectSpotlight({
  builds,
}: PinnedProjectSpotlightProps) {
  const reducedMotion = useReducedMotion();

  if (builds.length === 0) return null;

  return (
    <div className="relative space-y-8 pb-6 md:space-y-12">
      {builds.map((build, idx) => (
        <div
          key={build.id}
          className="md:sticky"
          style={{
            top: `calc(4.75rem + ${idx * 0.9}rem)`,
            zIndex: idx + 1,
          }}
        >
          <motion.article
            data-cursor="project"
            initial={
              reducedMotion
                ? false
                : {
                    opacity: 0,
                    x: idx % 2 === 0 ? -96 : 96,
                    y: 28,
                    rotate: idx % 2 === 0 ? -5 : 5,
                    scale: 0.96,
                  }
            }
            whileInView={
              reducedMotion
                ? undefined
                : { opacity: 1, x: 0, y: 0, rotate: 0, scale: 1 }
            }
            viewport={{ once: true, amount: 0.14 }}
            transition={
              reducedMotion
                ? { duration: 0 }
                : { duration: 0.55, ease: [0.22, 1, 0.36, 1] }
            }
          >
            <BuildPosterCard
              build={build}
              index={idx}
              total={builds.length}
            />
          </motion.article>
        </div>
      ))}
    </div>
  );
}
