"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { ArrowRight, ExternalLink } from "lucide-react";
import type { Project } from "@/data/projects";
import { PaperCard } from "@/components/scrapbook/PaperCard";
import { Sticker } from "@/components/stickers/Sticker";
import { EditorialLabel } from "@/components/typography/EditorialLabel";
import { TechnologyList } from "@/components/projects/TechnologyList";
import { GitHubIcon } from "@/components/ui/GitHubIcon";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { EASE_EDITORIAL, SPRING_PLAYFUL } from "@/lib/motion";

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

function SpotlightCardContent({
  project,
  index,
  total,
}: {
  project: Project;
  index: number;
  total: number;
}) {
  const steps = getProcessSteps(project);
  const hasSpecificRepo = isProjectSpecificRepo(project.githubUrl);

  return (
    <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
      {/* Left Column: Counter, Title, Description, Tech & Actions */}
      <div className="flex flex-col gap-5 lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-display rounded-full border border-[var(--border-strong)] bg-[var(--bg-cream)] px-3 py-1 text-xs font-bold tracking-[0.14em] text-[var(--text-charcoal)]">
              {formatCounter(index, total)}
            </span>
            <EditorialLabel accent={project.accentColor}>
              {project.category}
            </EditorialLabel>
            <EditorialLabel accent="neutral">{project.status}</EditorialLabel>
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="font-display text-2xl font-bold tracking-tight text-[var(--text-charcoal)] sm:text-3xl lg:text-4xl">
            {project.name}
          </h3>
          <p className="text-sm font-semibold text-[var(--accent-cobalt)] sm:text-base">
            {project.tagline}
          </p>
          <p className="max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[0.98rem]">
            {project.description}
          </p>
        </div>

        {/* Technology Stack */}
        <TechnologyList groups={project.technologies} />

        {/* Verified Actions */}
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

      {/* Right Column: Sticker + Real Architecture / Process Flow */}
      <div className="flex flex-col gap-4 rounded-[var(--radius-md)] border border-[var(--border-hairline)] bg-[var(--bg-cream)]/75 p-5 lg:col-span-5">
        <div className="flex items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-3">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--text-secondary)]">
              {project.architecture ? "System Pipeline" : "Core Capabilities"}
            </p>
            <p className="font-handwritten text-lg text-[var(--text-charcoal)]">
              how it works
            </p>
          </div>
          <Sticker
            id={project.stickerId}
            width={62}
            rotation={index % 2 === 0 ? -6 : 6}
            decorative
            interactive={false}
          />
        </div>

        <ol className="space-y-2.5">
          {steps.map((step, sIdx) => (
            <li
              key={step.label}
              className="flex items-start gap-3 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-paper)] px-3.5 py-2.5 shadow-[var(--shadow-paper)]"
            >
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--text-charcoal)] text-[10px] font-bold text-[var(--bg-paper)]">
                {sIdx + 1}
              </span>
              <div className="min-w-0">
                <p className="text-xs font-bold text-[var(--text-charcoal)]">
                  {step.label}
                </p>
                <p className="text-[11px] leading-snug text-[var(--text-secondary)]">
                  {step.detail}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export function PinnedProjectSpotlight({
  projects,
}: PinnedProjectSpotlightProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (projects.length <= 1) return;
    const next = Math.min(
      projects.length - 1,
      Math.max(0, Math.floor(latest * projects.length * 0.999))
    );
    if (next !== activeIndex) {
      setActiveIndex(next);
    }
  });

  const scrollToProject = (targetIdx: number) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const docTop = window.scrollY + rect.top;
    const maxScroll = Math.max(1, el.offsetHeight - window.innerHeight);
    const ratio =
      projects.length <= 1 ? 0 : targetIdx / Math.max(1, projects.length - 1);
    window.scrollTo({
      top: docTop + maxScroll * Math.min(0.95, ratio),
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  if (projects.length === 0) return null;

  const activeProject = projects[activeIndex] ?? projects[0];

  return (
    <div>
      {/* Desktop & Tablet: Pinned Center Scroll Spotlight */}
      <div
        ref={trackRef}
        className="relative hidden md:block"
        style={{ height: `${projects.length * 88}vh` }}
      >
        <div className="sticky top-20 flex min-h-[calc(100svh-6rem)] flex-col items-center justify-center gap-5 py-4">
          <div className="w-full max-w-5xl">
            <PaperCard
              variant="paper"
              rotation={-0.3}
              withTape
              className="p-6 shadow-[var(--shadow-sticker)] sm:p-8 lg:p-10"
            >
              <AnimatePresence mode="wait">
                <motion.article
                  key={activeProject.id}
                  aria-label={`${activeProject.name} spotlight`}
                  initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -14 }}
                  transition={
                    reducedMotion
                      ? { duration: 0 }
                      : { duration: 0.28, ease: EASE_EDITORIAL }
                  }
                >
                  <SpotlightCardContent
                    project={activeProject}
                    index={activeIndex}
                    total={projects.length}
                  />
                </motion.article>
              </AnimatePresence>
            </PaperCard>
          </div>

          {/* Interactive Step Selector */}
          <nav
            aria-label="Featured projects progress"
            className="flex flex-wrap items-center justify-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-paper)] px-3 py-1.5 shadow-[var(--shadow-paper)]"
          >
            {projects.map((p, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => scrollToProject(idx)}
                  aria-current={isCurrent ? "step" : undefined}
                  className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.08em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-cobalt)] ${
                    isCurrent
                      ? "bg-[var(--text-charcoal)] text-[var(--bg-paper)]"
                      : "text-[var(--text-secondary)] hover:bg-[var(--bg-cream)] hover:text-[var(--text-charcoal)]"
                  }`}
                >
                  {String(idx + 1).padStart(2, "0")} · {p.name}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Mobile: Clean Stacked Project Cards */}
      <div className="space-y-6 md:hidden">
        {projects.map((project, idx) => (
          <motion.article
            key={project.id}
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={reducedMotion ? { duration: 0 } : SPRING_PLAYFUL}
          >
            <PaperCard
              variant={idx % 2 === 0 ? "paper" : "cream"}
              rotation={idx % 2 === 0 ? -0.3 : 0.3}
              withTape
              className="p-5"
            >
              <SpotlightCardContent
                project={project}
                index={idx}
                total={projects.length}
              />
            </PaperCard>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
