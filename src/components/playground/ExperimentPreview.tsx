"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { Experiment } from "@/data/experiments";
import { PaperCard } from "@/components/scrapbook/PaperCard";
import { Sticker } from "@/components/stickers/Sticker";
import { EditorialLabel } from "@/components/typography/EditorialLabel";
import { ExperimentStatusBadge } from "@/components/playground/ExperimentStatusBadge";
import { SPRING_PLAYFUL } from "@/lib/motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function ExperimentPreview({
  experiment,
  index,
}: {
  experiment: Experiment;
  index: number;
}) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      layout={!reducedMotion}
      whileHover={reducedMotion ? undefined : { y: -4, transition: SPRING_PLAYFUL }}
      className="h-full"
    >
      <PaperCard
        variant={index % 2 === 0 ? "paper" : "cream"}
        rotation={index % 2 === 0 ? -0.6 : 0.6}
        className="flex h-full flex-col justify-between gap-4 p-5"
      >
        <div className="space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              <EditorialLabel accent={experiment.accentColor}>
                {experiment.category}
              </EditorialLabel>
              <ExperimentStatusBadge status={experiment.status} />
            </div>
            <Sticker id={experiment.stickerId} width={48} decorative />
          </div>

          <div>
            <h4 className="font-display text-lg font-bold text-[var(--text-charcoal)]">
              <Link
                href={`/playground/${experiment.slug}`}
                className="transition-colors hover:text-[var(--accent-cobalt)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
              >
                {experiment.name}
              </Link>
            </h4>
            <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
              {experiment.description}
            </p>
          </div>
        </div>

        <div className="border-t border-[var(--border-hairline)] pt-3">
          <Link
            href={`/playground/${experiment.slug}`}
            className="group inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--text-charcoal)] hover:text-[var(--accent-cobalt)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
          >
            <span>Open Lab Notes</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </PaperCard>
    </motion.div>
  );
}
