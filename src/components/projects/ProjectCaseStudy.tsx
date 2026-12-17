"use client";

import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { GitHubIcon } from "@/components/ui/GitHubIcon";
import type { Project } from "@/data/projects";
import { PaperCard } from "@/components/scrapbook/PaperCard";
import { Sticker } from "@/components/stickers/Sticker";
import { EditorialLabel } from "@/components/typography/EditorialLabel";
import { WordReveal } from "@/components/typography/WordReveal";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { TechnologyList } from "@/components/projects/TechnologyList";
import { ProjectNavigation } from "@/components/projects/ProjectNavigation";

export interface ProjectCaseStudyProps {
  project: Project;
  prev: Project | null;
  next: Project | null;
}

export function ProjectCaseStudy({ project, prev, next }: ProjectCaseStudyProps) {
  return (
    <article className="mx-auto max-w-[var(--container-max)] px-5 py-10 sm:px-8 lg:px-12 lg:py-16">
      {/* Top Breadcrumb */}
      <div className="mb-8">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--text-secondary)] transition-colors hover:text-[var(--text-charcoal)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Projects</span>
        </Link>
      </div>

      {/* A. Project Introduction */}
      <header className="mb-12 space-y-6 border-b border-[var(--border-hairline)] pb-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <EditorialLabel accent={project.accentColor}>
              {project.category}
            </EditorialLabel>
            <EditorialLabel accent="neutral">{project.status}</EditorialLabel>
          </div>
          <Sticker id={project.stickerId} width={64} rotation={6} decorative />
        </div>

        <WordReveal
          as="h1"
          text={project.name}
          trigger="mount"
          stagger={0.04}
          className="font-display text-4xl font-bold tracking-tight text-[var(--text-charcoal)] sm:text-5xl lg:text-6xl"
        />

        <p className="font-handwritten max-w-3xl text-2xl text-[var(--text-secondary)] sm:text-3xl">
          {project.tagline}
        </p>

        {/* I. Links */}
        {(project.githubUrl || project.liveUrl) && (
          <div className="flex flex-wrap items-center gap-3 pt-1">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--text-charcoal)] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--bg-paper)] transition-colors hover:bg-[var(--accent-cobalt)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub Repository</span>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-paper)] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--text-charcoal)] transition-colors hover:bg-[var(--accent-yellow)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>Live Demo</span>
              </a>
            )}
          </div>
        )}
      </header>

      {/* Hero Visual / Gallery */}
      <section aria-label="Project gallery" className="mb-14">
        <ProjectGallery
          projectName={project.name}
          screenshots={project.screenshots}
          fallbackStickerId={project.stickerId}
          defaultDevice={project.mockupDevice}
        />
      </section>

      <div className="space-y-12">
        {/* B. Overview */}
        <section aria-labelledby="overview-heading">
          <h2 id="overview-heading" className="font-display text-2xl font-bold text-[var(--text-charcoal)]">
            Overview
          </h2>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            {project.description}
          </p>
        </section>

        {/* C & D. Problem & Solution */}
        <section aria-label="Problem and solution" className="grid gap-6 md:grid-cols-2">
          <PaperCard variant="paper" rotation={-0.5}>
            <EditorialLabel accent="coral">Problem</EditorialLabel>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-charcoal)] sm:text-base">
              {project.problem}
            </p>
          </PaperCard>

          <PaperCard variant="cream" rotation={0.5}>
            <EditorialLabel accent="sage">Solution</EditorialLabel>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-charcoal)] sm:text-base">
              {project.solution}
            </p>
          </PaperCard>
        </section>

        {/* Contributions */}
        {project.contributions.length > 0 && (
          <section aria-labelledby="contrib-heading">
            <h2 id="contrib-heading" className="font-display text-2xl font-bold text-[var(--text-charcoal)]">
              My Contribution
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[var(--text-charcoal)] sm:text-base">
              {project.contributions.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-cobalt)]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* E. Architecture (only when available) */}
        {project.architecture && (
          <section aria-labelledby="arch-heading">
            <h2 id="arch-heading" className="font-display text-2xl font-bold text-[var(--text-charcoal)]">
              Architecture
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {project.architecture.summary}
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {project.architecture.layers.map((layer) => (
                <PaperCard key={layer.label} variant="paper" className="p-4">
                  <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--accent-cobalt)]">
                    {layer.label}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-charcoal)]">
                    {layer.detail}
                  </p>
                </PaperCard>
              ))}
            </div>
          </section>
        )}

        {/* F. Technology Stack */}
        {project.technologies.length > 0 && (
          <section aria-labelledby="stack-heading">
            <h2 id="stack-heading" className="font-display mb-4 text-2xl font-bold text-[var(--text-charcoal)]">
              Technology Stack
            </h2>
            <TechnologyList groups={project.technologies} grouped />
          </section>
        )}

        {/* G. Key Features */}
        {project.features.length > 0 && (
          <section aria-labelledby="features-heading">
            <h2 id="features-heading" className="font-display mb-4 text-2xl font-bold text-[var(--text-charcoal)]">
              Key Features
            </h2>
            <div className="grid gap-5 sm:grid-cols-2">
              {project.features.map((feat) => (
                <PaperCard key={feat.title} variant="cream" className="p-5">
                  <h3 className="font-display text-lg font-bold text-[var(--text-charcoal)]">
                    {feat.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {feat.description}
                  </p>
                </PaperCard>
              ))}
            </div>
          </section>
        )}

        {/* H. Challenges & Learnings (only when documented) */}
        {project.learnings && project.learnings.length > 0 && (
          <section aria-labelledby="learnings-heading">
            <h2 id="learnings-heading" className="font-display mb-3 text-2xl font-bold text-[var(--text-charcoal)]">
              Challenges &amp; Learnings
            </h2>
            <ul className="space-y-2 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {project.learnings.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </section>
        )}

        {/* J. Previous / Next / Back Navigation */}
        <ProjectNavigation prev={prev} next={next} />
      </div>
    </article>
  );
}
