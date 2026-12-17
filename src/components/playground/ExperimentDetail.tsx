"use client";

import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import type { Experiment } from "@/data/experiments";
import { PaperCard } from "@/components/scrapbook/PaperCard";
import { Sticker } from "@/components/stickers/Sticker";
import { EditorialLabel } from "@/components/typography/EditorialLabel";
import { WordReveal } from "@/components/typography/WordReveal";
import { ExperimentStatusBadge } from "@/components/playground/ExperimentStatusBadge";
import { ExperimentNavigation } from "@/components/playground/ExperimentNavigation";
import { StickerPlayground } from "@/components/playground/StickerPlayground";
import { GitHubIcon } from "@/components/ui/GitHubIcon";

export function ExperimentDetail({
  experiment,
  prev,
  next,
}: {
  experiment: Experiment;
  prev: Experiment | null;
  next: Experiment | null;
}) {
  return (
    <article className="mx-auto max-w-[var(--container-max)] px-5 py-10 sm:px-8 lg:px-12 lg:py-16">
      <div className="mb-8">
        <Link
          href="/#playground"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--text-secondary)] transition-colors hover:text-[var(--text-charcoal)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Playground</span>
        </Link>
      </div>

      {/* 1. Experiment Introduction */}
      <header className="mb-12 space-y-6 border-b border-[var(--border-hairline)] pb-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <EditorialLabel accent={experiment.accentColor}>
              {experiment.category}
            </EditorialLabel>
            <ExperimentStatusBadge status={experiment.status} />
          </div>
          <Sticker id={experiment.stickerId} width={64} rotation={6} decorative />
        </div>

        <WordReveal
          as="h1"
          text={experiment.name}
          trigger="mount"
          stagger={0.04}
          className="font-display text-4xl font-bold tracking-tight text-[var(--text-charcoal)] sm:text-5xl lg:text-6xl"
        />

        <p className="font-handwritten max-w-3xl text-2xl text-[var(--text-secondary)] sm:text-3xl">
          {experiment.tagline}
        </p>

        {(experiment.githubUrl || experiment.liveUrl) && (
          <div className="flex flex-wrap items-center gap-3 pt-1">
            {experiment.githubUrl && (
              <a
                href={experiment.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--text-charcoal)] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--bg-paper)] transition-colors hover:bg-[var(--accent-cobalt)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub Repository</span>
              </a>
            )}
            {experiment.liveUrl && (
              <Link
                href={experiment.liveUrl}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-paper)] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--text-charcoal)] transition-colors hover:bg-[var(--accent-yellow)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>Try Interactive Demo</span>
              </Link>
            )}
          </div>
        )}
      </header>

      <div className="space-y-12">
        {/* 2 & 3. Why I Built It & What It Does */}
        {(experiment.whyIBuiltIt || experiment.whatItDoes) && (
          <section className="grid gap-6 md:grid-cols-2">
            {experiment.whyIBuiltIt && (
              <PaperCard variant="paper" rotation={-0.5}>
                <EditorialLabel accent="yellow">Why I Built It</EditorialLabel>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-charcoal)] sm:text-base">
                  {experiment.whyIBuiltIt}
                </p>
              </PaperCard>
            )}
            {experiment.whatItDoes && (
              <PaperCard variant="cream" rotation={0.5}>
                <EditorialLabel accent="sage">What It Does</EditorialLabel>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-charcoal)] sm:text-base">
                  {experiment.whatItDoes}
                </p>
              </PaperCard>
            )}
          </section>
        )}

        {/* 4. Technologies Used */}
        {experiment.technologies.length > 0 && (
          <section>
            <h2 className="font-display mb-4 text-2xl font-bold text-[var(--text-charcoal)]">
              Technologies Used
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {experiment.technologies.map((tech) => (
                <span
                  key={tech.name}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-paper)] px-4 py-1.5 text-xs font-medium text-[var(--text-charcoal)] shadow-[var(--shadow-paper)]"
                >
                  {tech.stickerId && (
                    <Sticker id={tech.stickerId} width={20} decorative interactive={false} />
                  )}
                  <span>{tech.name}</span>
                </span>
              ))}
            </div>
          </section>
        )}

        {/* 5. Interactive Demonstration (for Sticker Canvas) */}
        {experiment.slug === "interactive-sticker-canvas" && (
          <section>
            <h2 className="font-display mb-4 text-2xl font-bold text-[var(--text-charcoal)]">
              Live Interactive Canvas
            </h2>
            <StickerPlayground />
          </section>
        )}

        {/* 6. Implementation Notes */}
        {experiment.implementationNotes && experiment.implementationNotes.length > 0 && (
          <section>
            <h2 className="font-display mb-3 text-2xl font-bold text-[var(--text-charcoal)]">
              Implementation Notes
            </h2>
            <ul className="space-y-2 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {experiment.implementationNotes.map((note, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-cobalt)]"
                  />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* 8. Related / Adjacent Navigation */}
        <ExperimentNavigation prev={prev} next={next} />
      </div>
    </article>
  );
}
