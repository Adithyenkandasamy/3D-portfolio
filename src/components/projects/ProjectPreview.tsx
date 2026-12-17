"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ExternalLink } from "lucide-react";
import { GitHubIcon } from "@/components/ui/GitHubIcon";
import type { Project } from "@/data/projects";
import { PaperCard } from "@/components/scrapbook/PaperCard";
import { Sticker } from "@/components/stickers/Sticker";
import { EditorialLabel } from "@/components/typography/EditorialLabel";
import { TechnologyList } from "@/components/projects/TechnologyList";
import { SPRING_PLAYFUL } from "@/lib/motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export interface ProjectPreviewProps {
  project: Project;
  index: number;
}

export function ProjectPreview({ project, index }: ProjectPreviewProps) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      data-cursor="project"
      layout={!reducedMotion}
      whileHover={reducedMotion ? undefined : { y: -4, transition: SPRING_PLAYFUL }}
      className="h-full"
    >
      <PaperCard
        variant={index % 2 === 0 ? "paper" : "cream"}
        rotation={index % 2 === 0 ? -0.6 : 0.6}
        className="flex h-full flex-col justify-between gap-5 p-6"
      >
        <div className="space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <EditorialLabel accent={project.accentColor}>
                {project.category}
              </EditorialLabel>
              <span className="text-[11px] font-medium uppercase tracking-[0.07em] text-[var(--text-secondary)]">
                {project.status}
              </span>
            </div>

            <Sticker
              id={project.stickerId}
              width={52}
              rotation={index % 2 === 0 ? 6 : -6}
              decorative
            />
          </div>

          <div>
            <h4 className="font-display text-xl font-bold tracking-tight text-[var(--text-charcoal)]">
              <Link
                href={`/projects/${project.slug}`}
                className="transition-colors hover:text-[var(--accent-cobalt)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
              >
                {project.name}
              </Link>
            </h4>
            <p className="mt-1 text-sm font-medium text-[var(--text-charcoal)]/80">
              {project.tagline}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              {project.description}
            </p>
          </div>

          <TechnologyList groups={project.technologies} />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-4">
          <Link
            href={`/projects/${project.slug}`}
            className="group inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--text-charcoal)] transition-colors hover:text-[var(--accent-cobalt)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
          >
            <span>Case study</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>

          <div className="flex items-center gap-2">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.name} GitHub repository`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-paper)] text-[var(--text-charcoal)] transition-colors hover:bg-[var(--accent-yellow)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.name} live demo`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-paper)] text-[var(--text-charcoal)] transition-colors hover:bg-[var(--accent-yellow)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </PaperCard>
    </motion.div>
  );
}
