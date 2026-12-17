"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ExternalLink } from "lucide-react";
import type { Experiment } from "@/data/experiments";
import { PaperCard } from "@/components/scrapbook/PaperCard";
import { Sticker } from "@/components/stickers/Sticker";
import { EditorialLabel } from "@/components/typography/EditorialLabel";
import { ExperimentStatusBadge } from "@/components/playground/ExperimentStatusBadge";
import { GitHubIcon } from "@/components/ui/GitHubIcon";
import { EDITORIAL_REVEAL, SPRING_PLAYFUL } from "@/lib/motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function FeaturedExperiment({
  experiment,
  index,
}: {
  experiment: Experiment;
  index: number;
}) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.article
      variants={reducedMotion ? undefined : EDITORIAL_REVEAL}
      initial={reducedMotion ? false : "hidden"}
      whileInView={reducedMotion ? undefined : "visible"}
      viewport={{ once: true, amount: 0.2 }}
      custom={index * 0.08}
      whileHover={reducedMotion ? undefined : { y: -4, transition: SPRING_PLAYFUL }}
      className="h-full"
    >
      <PaperCard
        variant={index % 2 === 0 ? "paper" : "cream"}
        rotation={index % 2 === 0 ? -0.9 : 0.9}
        withTape
        className="flex h-full flex-col justify-between gap-6 p-6 sm:p-8"
      >
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <EditorialLabel accent={experiment.accentColor}>
                {experiment.category}
              </EditorialLabel>
              <ExperimentStatusBadge status={experiment.status} />
            </div>

            <Sticker
              id={experiment.stickerId}
              width={64}
              rotation={index % 2 === 0 ? 6 : -6}
              decorative
            />
          </div>

          <div>
            <h4 className="font-display text-2xl font-bold tracking-tight text-[var(--text-charcoal)] sm:text-3xl">
              <Link
                href={`/playground/${experiment.slug}`}
                className="transition-colors hover:text-[var(--accent-cobalt)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
              >
                {experiment.name}
              </Link>
            </h4>
            <p className="font-handwritten mt-1 text-xl text-[var(--text-secondary)]">
              {experiment.tagline}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {experiment.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {experiment.technologies.map((tech) => (
              <span
                key={tech.name}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-paper)] px-3 py-1 text-xs font-medium text-[var(--text-charcoal)]"
              >
                {tech.stickerId && (
                  <Sticker id={tech.stickerId} width={18} decorative interactive={false} />
                )}
                <span>{tech.name}</span>
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-4">
          <Link
            href={`/playground/${experiment.slug}`}
            className="group inline-flex items-center gap-2 rounded-full bg-[var(--text-charcoal)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--bg-paper)] transition-colors hover:bg-[var(--accent-cobalt)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
          >
            <span>Inspect Experiment</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>

          <div className="flex items-center gap-2">
            {experiment.githubUrl && (
              <a
                href={experiment.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${experiment.name} GitHub`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-paper)] text-[var(--text-charcoal)] hover:bg-[var(--accent-yellow)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
              </a>
            )}
            {experiment.liveUrl && (
              <Link
                href={experiment.liveUrl}
                aria-label={`${experiment.name} live view`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-paper)] text-[var(--text-charcoal)] hover:bg-[var(--accent-yellow)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
      </PaperCard>
    </motion.article>
  );
}
