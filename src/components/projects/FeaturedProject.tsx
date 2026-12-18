"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ExternalLink } from "lucide-react";
import { GitHubIcon } from "@/components/ui/GitHubIcon";
import type { Project } from "@/data/projects";
import { PaperCard } from "@/components/scrapbook/PaperCard";
import { Sticker } from "@/components/stickers/Sticker";
import { EditorialLabel } from "@/components/typography/EditorialLabel";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { TechnologyList } from "@/components/projects/TechnologyList";
import { EDITORIAL_REVEAL } from "@/lib/motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export interface FeaturedProjectProps {
  project: Project;
  index: number;
}

export function FeaturedProject({ project, index }: FeaturedProjectProps) {
  const reducedMotion = useReducedMotion();
  const isReversed = index % 2 === 1;

  return (
    <motion.article
      data-cursor="project"
      variants={reducedMotion ? undefined : EDITORIAL_REVEAL}
      initial={reducedMotion ? false : "hidden"}
      whileInView={reducedMotion ? undefined : "visible"}
      viewport={{ once: true, amount: 0.15 }}
      custom={0.05}
      className="relative"
    >
      <PaperCard
        variant={index % 2 === 0 ? "paper" : "cream"}
        rotation={index % 2 === 0 ? -0.4 : 0.4}
        withTape
        className="relative p-6 shadow-[var(--shadow-sticker)] sm:p-8 lg:p-10"
      >
        {/* Decorative paper-clip pin on each stacked sheet */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-4 left-5 z-20 hidden sm:block"
        >
          <Sticker
            id="paper-clip"
            width={44}
            rotation={index % 2 === 0 ? -14 : 14}
            decorative
            interactive={false}
          />
        </div>
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Visual / Gallery Column */}
          <div
            className={`relative lg:col-span-6 ${
              isReversed ? "lg:order-2" : "lg:order-1"
            }`}
          >
            <ProjectGallery
              projectName={project.name}
              screenshots={project.screenshots}
              fallbackStickerId={project.stickerId}
              defaultDevice={project.mockupDevice}
            />
          </div>

          {/* Editorial Content Column */}
          <div
            className={`flex flex-col gap-5 lg:col-span-6 ${
              isReversed ? "lg:order-1" : "lg:order-2"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <EditorialLabel accent={project.accentColor}>
                  Featured 0{index + 1} · {project.category}
                </EditorialLabel>
                <EditorialLabel accent="neutral">{project.status}</EditorialLabel>
              </div>

              <Sticker
                id={project.stickerId}
                width={56}
                rotation={isReversed ? -8 : 8}
                decorative
              />
            </div>

            <div>
              <h3 className="font-display text-2xl font-bold tracking-tight text-[var(--text-charcoal)] sm:text-3xl lg:text-4xl">
                <Link
                  href={`/projects/${project.slug}`}
                  className="transition-colors hover:text-[var(--accent-cobalt)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
                >
                  {project.name}
                </Link>
              </h3>
              <p className="font-handwritten mt-1 text-xl text-[var(--text-secondary)] sm:text-2xl">
                {project.tagline}
              </p>
            </div>

            <div className="grid gap-3 rounded-[var(--radius-md)] border border-[var(--border-hairline)] bg-[var(--bg-cream)]/70 p-4 text-sm">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--text-secondary)]">
                  Problem
                </span>
                <p className="mt-0.5 leading-relaxed text-[var(--text-charcoal)]">
                  {project.problem}
                </p>
              </div>
              <div className="border-t border-dashed border-[var(--border-hairline)] pt-3">
                <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--text-secondary)]">
                  Solution &amp; Contribution
                </span>
                <p className="mt-0.5 leading-relaxed text-[var(--text-charcoal)]">
                  {project.solution}
                </p>
              </div>
            </div>

            <TechnologyList groups={project.technologies} />

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href={`/projects/${project.slug}`}
                className="group inline-flex items-center gap-2 rounded-full bg-[var(--text-charcoal)] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.09em] text-[var(--bg-paper)] transition-colors hover:bg-[var(--accent-cobalt)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
              >
                <span>Read Case Study</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-paper)] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--text-charcoal)] transition-colors hover:bg-[var(--accent-yellow)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>
              )}

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-paper)] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--text-charcoal)] transition-colors hover:bg-[var(--accent-yellow)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Live Demo</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </PaperCard>
    </motion.article>
  );
}
