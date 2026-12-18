"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
} from "lucide-react";
import { GitHubIcon } from "@/components/ui/GitHubIcon";
import type { Project } from "@/data/projects";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { TechnologyList } from "@/components/projects/TechnologyList";
import { EditorialLabel } from "@/components/typography/EditorialLabel";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export interface DeathNoteProjectBookProps {
  projects: Project[];
}

const RULED_PAPER_STYLE = {
  backgroundImage:
    "repeating-linear-gradient(to bottom, transparent 0px, transparent 27px, rgba(32, 32, 32, 0.075) 27px, rgba(32, 32, 32, 0.075) 28px)",
};

function ProjectPageLeft({
  project,
  pageNumber,
}: {
  project: Project;
  pageNumber: number;
}) {
  return (
    <div
      style={RULED_PAPER_STYLE}
      className="relative flex h-full flex-col justify-between bg-[#FAF6EC] p-6 pl-9 text-[#202020] sm:p-8 sm:pl-12"
    >
      {/* Classic notebook crimson margin line */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-6 w-px bg-[#ED665B]/45 sm:left-8"
      />
      {/* Center spine shadow on right edge */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-[#141417]/12 to-transparent"
      />

      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-display text-[11px] font-bold uppercase tracking-[0.18em] text-[#5E5A54]">
            Entry No. 0{pageNumber} · {project.category}
          </span>
          <EditorialLabel accent={project.accentColor}>
            {project.status}
          </EditorialLabel>
        </div>

        <div>
          <h3 className="font-display text-2xl font-extrabold leading-tight tracking-tight text-[#141417] sm:text-3xl">
            {project.name}
          </h3>
          <p className="mt-1.5 text-sm font-medium text-[#4B69F0]">
            {project.tagline}
          </p>
        </div>

        <div className="space-y-3 pt-1 text-xs leading-relaxed text-[#3E3B36] sm:text-sm">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#5E5A54]">
              Problem
            </p>
            <p className="mt-0.5 line-clamp-3">{project.problem}</p>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#5E5A54]">
              Solution
            </p>
            <p className="mt-0.5 line-clamp-3">{project.solution}</p>
          </div>
        </div>
      </div>

      <div className="space-y-3 pt-4">
        <TechnologyList groups={project.technologies} />
        <div className="flex items-center justify-between border-t border-[#202020]/10 pt-2.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#5E5A54]">
          <span>DEATH NOTE OF PROJECTS</span>
          <span>Page 0{pageNumber * 2 - 1}</span>
        </div>
      </div>
    </div>
  );
}

function ProjectPageRight({
  project,
  pageNumber,
}: {
  project: Project;
  pageNumber: number;
}) {
  return (
    <div
      style={RULED_PAPER_STYLE}
      className="relative flex h-full flex-col justify-between bg-[#FAF6EC] p-6 text-[#202020] sm:p-8"
    >
      {/* Center spine shadow on left edge */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-[#141417]/14 to-transparent"
      />

      <div className="space-y-4">
        <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.15em] text-[#5E5A54]">
          <span>Visual Evidence &amp; Build</span>
          <span>{project.category}</span>
        </div>

        <div className="overflow-hidden rounded-[var(--radius-sm)] border border-[#202020]/12 bg-[#FFFDF8] p-2 shadow-sm">
          <ProjectGallery
            projectName={project.name}
            screenshots={project.screenshots}
            fallbackStickerId={project.stickerId}
            defaultDevice={project.mockupDevice}
          />
        </div>

        {project.features.length > 0 && (
          <ul className="space-y-1.5 text-xs text-[#3E3B36]">
            {project.features.slice(0, 2).map((h) => (
              <li key={h.title} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ED665B]" />
                <span>
                  <strong className="font-semibold text-[#141417]">
                    {h.title}:
                  </strong>{" "}
                  {h.description}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#202020]/10 pt-3">
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#141417] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.08em] text-[#FAF6EC] transition-colors hover:bg-[#4B69F0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4B69F0]"
          >
            <span>Case Study</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.name} GitHub (opens in new tab)`}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#202020]/20 bg-[#FFFDF8] px-3.5 py-2 text-[11px] font-semibold text-[#202020] transition-colors hover:border-[#202020]/45"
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
              className="inline-flex items-center gap-1.5 rounded-full border border-[#202020]/20 bg-[#FFFDF8] px-3.5 py-2 text-[11px] font-semibold text-[#202020] transition-colors hover:border-[#202020]/45"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Live</span>
            </a>
          )}
        </div>

        <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#5E5A54]">
          Page 0{pageNumber * 2}
        </span>
      </div>
    </div>
  );
}

interface FlippingLeafProps {
  index: number;
  totalLeaves: number;
  progress: MotionValue<number>;
  front: React.ReactNode;
  back: React.ReactNode;
}

function FlippingLeaf({
  index,
  totalLeaves,
  progress,
  front,
  back,
}: FlippingLeafProps) {
  const step = 0.78 / totalLeaves;
  const start = index * step;
  const end = start + step * 0.92;

  const rotateY = useTransform(progress, [start, end], [0, -180], {
    clamp: true,
  });
  // Keep flipping page on top while it turns, then drop behind newer pages
  const zIndex = useTransform(progress, (p) => {
    const mid = (start + end) / 2;
    return p < mid ? totalLeaves - index + 20 : index + 1;
  });

  return (
    <motion.div
      style={{
        rotateY,
        zIndex,
        transformOrigin: "left center",
        transformStyle: "preserve-3d",
      }}
      className="absolute inset-y-0 right-0 w-1/2"
    >
      {/* Front of leaf (right side before flip) */}
      <div
        style={{ backfaceVisibility: "hidden" }}
        className="absolute inset-0 overflow-hidden rounded-r-[14px] border border-[#202020]/15 shadow-[0_12px_30px_rgba(20,20,23,0.18)]"
      >
        {front}
      </div>

      {/* Back of leaf (left side after flip) */}
      <div
        style={{
          backfaceVisibility: "hidden",
          transform: "rotateY(180deg)",
        }}
        className="absolute inset-0 overflow-hidden rounded-l-[14px] border border-[#202020]/15 shadow-[0_12px_30px_rgba(20,20,23,0.18)]"
      >
        {back}
      </div>
    </motion.div>
  );
}

export function DeathNoteProjectBook({ projects }: DeathNoteProjectBookProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [mobilePage, setMobilePage] = useState(0);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  // Cover opens first (0), then each project spread flips to reveal the End Page
  const totalLeaves = 1 + projects.length;

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    if (latest < 0.12) {
      setActiveIndex(0);
    } else if (latest > 0.78) {
      setActiveIndex(projects.length + 1);
    } else {
      const idx = Math.min(
        projects.length,
        Math.max(1, Math.ceil((latest / 0.78) * projects.length))
      );
      setActiveIndex(idx);
    }
  });

  const scrollToSpread = (targetIdx: number) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const docTop = window.scrollY + rect.top;
    const maxScroll = Math.max(1, el.offsetHeight - window.innerHeight);
    const ratio =
      targetIdx === 0
        ? 0
        : targetIdx > projects.length
        ? 0.94
        : Math.min(0.84, (targetIdx / (projects.length + 0.5)) * 0.82);
    window.scrollTo({
      top: docTop + maxScroll * ratio,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  if (projects.length === 0) return null;

  const isMobileEndPage = mobilePage >= projects.length;
  const currentMobileProject =
    projects[Math.max(0, Math.min(projects.length - 1, mobilePage))];

  return (
    <div className="space-y-6">
      {/* Desktop 3D Scroll-Driven Death Note Book */}
      <div
        ref={trackRef}
        className="relative hidden lg:block"
        style={{ height: `${(projects.length + 2) * 64}vh` }}
      >
        <div className="sticky top-20 flex flex-col items-center gap-4">
          {/* 3D Book Stage */}
          <div
            style={{ perspective: "2000px" }}
            className="relative h-[520px] w-full max-w-[1060px] xl:h-[560px] xl:max-w-[1160px]"
          >
            {/* Static Left Base (Inside Back Cover / Rules) */}
            <div className="absolute inset-y-0 left-0 w-1/2 overflow-hidden rounded-l-[14px] border border-[#202020]/25 bg-[#1B1B1F] p-8 text-[#EDE7D9] shadow-2xl">
              <div className="flex h-full flex-col justify-between border border-white/10 p-6">
                <div className="space-y-3">
                  <p className="font-display text-xs font-bold uppercase tracking-[0.22em] text-[#ED665B]">
                    Death Note · Rules
                  </p>
                  <h4 className="font-display text-2xl font-bold tracking-tight text-white">
                    HOW TO READ THIS NOTEBOOK
                  </h4>
                  <ul className="space-y-2 pt-2 text-xs leading-relaxed text-[#CFC8BA]">
                    <li>
                      I. Scroll smoothly down to turn each page and inspect the
                      build written inside.
                    </li>
                    <li>
                      II. Every entry records real problem-solving, architecture,
                      and implemented code.
                    </li>
                    <li>
                      III. Use the page tabs below to jump directly to any
                      project spread.
                    </li>
                  </ul>
                </div>
                <p className="font-handwritten text-lg text-[#F5DB79]">
                  &ldquo;The project written in this note shall be shipped.&rdquo;
                </p>
              </div>
            </div>

            {/* Static Right Base (End Page — Closing Spread) */}
            <div
              style={RULED_PAPER_STYLE}
              className="absolute inset-y-0 right-0 flex w-1/2 flex-col justify-between overflow-hidden rounded-r-[14px] border border-[#202020]/20 bg-[#FAF6EC] p-8 text-[#202020] shadow-2xl"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-[#141417]/14 to-transparent"
              />
              <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.18em] text-[#5E5A54]">
                <span>End of Featured Chapter</span>
                <span>FIN</span>
              </div>

              <div className="space-y-4">
                <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#ED665B]">
                  Death Note of Projects
                </p>
                <h4 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-[#141417]">
                  EVERY BUILD STARTS WITH CURIOSITY.
                </h4>
                <p className="text-sm leading-relaxed text-[#3E3B36]">
                  You&apos;ve reached the final featured page — keep scrolling or
                  jump below to filter through the full archive of published
                  systems, AI tools, and experiments.
                </p>
                <div className="pt-2">
                  <a
                    href="#projects-archive"
                    className="inline-flex items-center gap-2 rounded-full bg-[#141417] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.09em] text-[#FAF6EC] transition-colors hover:bg-[#4B69F0]"
                  >
                    <span>Explore Full Archive</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[#202020]/10 pt-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#5E5A54]">
                <span>ADITHYEN®</span>
                <span>To be continued...</span>
              </div>
            </div>

            {/* Leaf 0: Front Leather Cover (Front = DEATH NOTE Cover, Back = Project 1 Left Page) */}
            <FlippingLeaf
              index={0}
              totalLeaves={totalLeaves}
              progress={smoothProgress}
              front={
                <div className="relative flex h-full w-full flex-col items-center justify-end bg-[#141417] p-6 text-center text-[#F5F0E8]">
                  <Image
                    src="/assets/branding/death-note-cover.webp"
                    alt="Death Note of Projects leather hardcover"
                    fill
                    sizes="(max-width: 1280px) 530px, 580px"
                    className="object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/85 via-black/45 to-transparent"
                  />
                  <div className="relative z-10 space-y-1 pb-1">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/80">
                      Scroll smoothly to open &amp; turn pages ↓
                    </p>
                    <p className="font-handwritten text-base text-[#F5DB79]">
                      {projects.length} featured builds inside
                    </p>
                  </div>
                </div>
              }
              back={<ProjectPageLeft project={projects[0]} pageNumber={1} />}
            />

            {/* Project Leaves (Front = Project i Right Page, Back = Next Project Left Page or Closing Inside Cover) */}
            {projects.map((project, idx) => {
              const nextProject = projects[idx + 1];
              return (
                <FlippingLeaf
                  key={project.id}
                  index={idx + 1}
                  totalLeaves={totalLeaves}
                  progress={smoothProgress}
                  front={
                    <ProjectPageRight project={project} pageNumber={idx + 1} />
                  }
                  back={
                    nextProject ? (
                      <ProjectPageLeft
                        project={nextProject}
                        pageNumber={idx + 2}
                      />
                    ) : (
                      <div className="relative flex h-full w-full flex-col justify-between bg-[#141417] p-8 text-[#FAF6EC]">
                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/45">
                          ADITHYEN® · ARCHIVE
                        </span>
                        <div className="space-y-3 border border-white/10 p-6">
                          <p className="font-serif text-3xl font-black tracking-[0.1em] text-white">
                            DEATH NOTE
                          </p>
                          <p className="text-xs font-bold uppercase tracking-[0.26em] text-[#ED665B]">
                            END OF FEATURED PAGES
                          </p>
                          <p className="pt-2 text-xs leading-relaxed text-[#CFC8BA]">
                            More projects, experiments, and architecture notes
                            await in the archive right below.
                          </p>
                        </div>
                        <p className="font-handwritten text-lg text-[#F5DB79]">
                          &ldquo;Still building, still learning.&rdquo;
                        </p>
                      </div>
                    )
                  }
                />
              );
            })}
          </div>

          {/* Interactive Page Jump Strip */}
          <div className="flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-paper)] px-3 py-1.5 shadow-[var(--shadow-paper)]">
            <BookOpen
              className="h-3.5 w-3.5 text-[var(--accent-cobalt)]"
              aria-hidden="true"
            />
            <button
              type="button"
              onClick={() => scrollToSpread(0)}
              className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.1em] transition-colors ${
                activeIndex === 0
                  ? "bg-[#141417] text-[#FAF6EC]"
                  : "text-[var(--text-secondary)] hover:bg-[var(--bg-cream)]"
              }`}
            >
              Cover
            </button>
            {projects.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => scrollToSpread(idx + 1)}
                className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.1em] transition-colors ${
                  activeIndex === idx + 1
                    ? "bg-[#4B69F0] text-[#FFFDF8]"
                    : "text-[var(--text-secondary)] hover:bg-[var(--bg-cream)]"
                }`}
              >
                0{idx + 1} · {p.name.split(" ")[0]}
              </button>
            ))}
            <button
              type="button"
              onClick={() => scrollToSpread(projects.length + 1)}
              className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.1em] transition-colors ${
                activeIndex === projects.length + 1
                  ? "bg-[#141417] text-[#FAF6EC]"
                  : "text-[var(--text-secondary)] hover:bg-[var(--bg-cream)]"
              }`}
            >
              End
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Clean Interactive Notebook */}
      <div className="space-y-4 lg:hidden">
        <div className="overflow-hidden rounded-[var(--radius-md)] border-2 border-[#141417] bg-[#141417] shadow-[var(--shadow-sticker)]">
          <div className="flex items-center justify-between px-4 py-3 text-[#FAF6EC]">
            <div>
              <p className="font-serif text-lg font-black tracking-[0.1em]">
                DEATH NOTE
              </p>
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#ED665B]">
                OF PROJECTS
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                aria-label="Previous project page"
                onClick={() =>
                  setMobilePage(
                    (prev) =>
                      (prev - 1 + (projects.length + 1)) % (projects.length + 1)
                  )
                }
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-white hover:bg-white/10"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="px-1.5 text-xs font-bold">
                {isMobileEndPage ? "End" : `${mobilePage + 1}/${projects.length}`}
              </span>
              <button
                type="button"
                aria-label="Next project page"
                onClick={() =>
                  setMobilePage((prev) => (prev + 1) % (projects.length + 1))
                }
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-white hover:bg-white/10"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {isMobileEndPage ? (
            <div
              style={RULED_PAPER_STYLE}
              className="space-y-4 bg-[#FAF6EC] p-6 text-[#202020]"
            >
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#ED665B]">
                End of Featured Chapter
              </p>
              <h4 className="font-display text-2xl font-extrabold text-[#141417]">
                EVERY BUILD STARTS WITH CURIOSITY.
              </h4>
              <p className="text-sm text-[#3E3B36]">
                Explore the full archive below for all published systems, AI
                tools, and experiments.
              </p>
              <a
                href="#projects-archive"
                className="inline-flex items-center gap-2 rounded-full bg-[#141417] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.09em] text-[#FAF6EC]"
              >
                <span>Explore Full Archive</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          ) : (
            <div className="divide-y divide-[#202020]/10 bg-[#FAF6EC]">
              <ProjectPageLeft
                project={currentMobileProject}
                pageNumber={mobilePage + 1}
              />
              <ProjectPageRight
                project={currentMobileProject}
                pageNumber={mobilePage + 1}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
