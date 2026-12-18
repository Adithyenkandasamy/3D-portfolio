"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ExternalLink } from "lucide-react";
import type { Project } from "@/data/projects";
import { PaperCard } from "@/components/scrapbook/PaperCard";
import { Sticker } from "@/components/stickers/Sticker";
import { EditorialLabel } from "@/components/typography/EditorialLabel";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { TechnologyList } from "@/components/projects/TechnologyList";
import { GitHubIcon } from "@/components/ui/GitHubIcon";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export interface PinnedProjectSpotlightProps {
  projects: Project[];
}

function isProjectSpecificRepo(url?: string): url is string {
  if (!url) return false;
  const trimmed = url.replace(/\/+$/, "");
  return trimmed !== "https://github.com/Adithyenkandasamy";
}

function formatCounter(index: number, total: number): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(index + 1)} / ${pad(total)}`;
}

function getProcessSteps(project: Project): { label: string; detail: string }[] {
  if (project.architecture?.layers && project.architecture.layers.length > 0) {
    return project.architecture.layers;
  }
  return project.features.map((f) => ({
    label: f.title,
    detail: f.description,
  }));
}

function ProjectPosterCard({
  project,
  index,
  total,
}: {
  project: Project;
  index: number;
  total: number;
}) {
  const isReversed = index % 2 === 1;
  const steps = getProcessSteps(project);
  const hasSpecificRepo = isProjectSpecificRepo(project.githubUrl);

  return (
    <PaperCard
      variant={index % 2 === 0 ? "paper" : "cream"}
      rotation={index % 2 === 0 ? -0.45 : 0.45}
      withTape
      className="relative p-6 shadow-[var(--shadow-sticker)] sm:p-8 lg:p-10"
    >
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

      <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Visual Poster Preview + Real Process Flow */}
        <div
          className={`flex flex-col gap-4 lg:col-span-6 ${
            isReversed ? "lg:order-2" : "lg:order-1"
          }`}
        >
          <ProjectGallery
            projectName={project.name}
            screenshots={project.screenshots}
            fallbackStickerId={project.stickerId}
            defaultDevice={project.mockupDevice}
          />

          <div className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-paper)]/80 p-3.5">
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--text-secondary)]">
              {project.architecture ? "System Pipeline" : "Core Capabilities"}
            </p>
            <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-[var(--text-charcoal)]">
              {steps.map((step, sIdx) => (
                <span key={step.label} className="inline-flex items-center gap-1.5">
                  <span className="rounded bg-[var(--bg-cream)] px-2 py-0.5 border border-[var(--border-hairline)]">
                    {step.label}
                  </span>
                  {sIdx < steps.length - 1 && (
                    <span aria-hidden="true" className="text-[var(--accent-cobalt)]">
                      →
                    </span>
                  )}
                </span>
              ))}
            </div>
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
              <span className="font-display rounded-full border border-[var(--border-strong)] bg-[var(--bg-cream)] px-3 py-1 text-xs font-bold tracking-[0.14em] text-[var(--text-charcoal)]">
                {formatCounter(index, total)}
              </span>
              <EditorialLabel accent={project.accentColor}>
                {project.category}
              </EditorialLabel>
              <EditorialLabel accent="neutral">{project.status}</EditorialLabel>
            </div>

            <Sticker
              id={project.stickerId}
              width={52}
              rotation={index % 2 === 0 ? -6 : 6}
              decorative
              interactive={false}
            />
          </div>

          <div className="space-y-2">
            <h3 className="font-display text-2xl font-bold tracking-tight text-[var(--text-charcoal)] sm:text-3xl lg:text-4xl">
              {project.name}
            </h3>
            <p className="text-sm font-semibold text-[var(--accent-cobalt)] sm:text-base">
              {project.tagline}
            </p>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[0.96rem]">
              {project.description}
            </p>
          </div>

          <TechnologyList groups={project.technologies} />

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href={`/projects/${project.slug}`}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--text-charcoal)] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.08em] text-[var(--bg-paper)] shadow-[var(--shadow-paper)] transition-colors hover:bg-[var(--accent-cobalt)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-cobalt)]"
            >
              <span>Case Study</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>

            {hasSpecificRepo && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.name} GitHub repository (opens in new tab)`}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-paper)] px-4 py-2.5 text-xs font-semibold text-[var(--text-charcoal)] transition-colors hover:bg-[var(--bg-cream)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-cobalt)]"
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
                aria-label={`${project.name} live demo (opens in new tab)`}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-paper)] px-4 py-2.5 text-xs font-semibold text-[var(--text-charcoal)] transition-colors hover:bg-[var(--bg-cream)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-cobalt)]"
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
  projects,
}: PinnedProjectSpotlightProps) {
  const reducedMotion = useReducedMotion();

  if (projects.length === 0) return null;

  return (
    <div className="relative space-y-8 pb-6 md:space-y-14">
      {projects.map((project, idx) => (
        <div
          key={project.id}
          className="md:sticky"
          style={{
            top: `calc(5rem + ${idx * 1.15}rem)`,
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
            <ProjectPosterCard
              project={project}
              index={idx}
              total={projects.length}
            />
          </motion.article>
        </div>
      ))}
    </div>
  );
}
