"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Project, ProjectCategory } from "@/data/projects";
import { ProjectPreview } from "@/components/projects/ProjectPreview";
import { EASE_EDITORIAL } from "@/lib/motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export interface ProjectFilterProps {
  projects: Project[];
  categories: ProjectCategory[];
}

export function ProjectFilter({ projects, categories }: ProjectFilterProps) {
  const [selected, setSelected] = useState<"All" | ProjectCategory>("All");
  const reducedMotion = useReducedMotion();

  const filtered =
    selected === "All"
      ? projects
      : projects.filter((p) => p.category === selected);

  const tabs: ("All" | ProjectCategory)[] = ["All", ...categories];

  return (
    <div className="space-y-8">
      {/* Filter Bar */}
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-hairline)] pb-5 sm:flex-row sm:items-center">
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-2"
        >
          {tabs.map((tab) => {
            const count =
              tab === "All"
                ? projects.length
                : projects.filter((p) => p.category === tab).length;
            const isActive = selected === tab;

            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelected(tab)}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.07em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)] ${
                  isActive
                    ? "border-[var(--text-charcoal)] bg-[var(--text-charcoal)] text-[var(--bg-paper)]"
                    : "border-[var(--border-hairline)] bg-[var(--bg-paper)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-charcoal)]"
                }`}
              >
                <span>{tab === "All" ? "All Projects" : tab}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                    isActive
                      ? "bg-[var(--accent-yellow)] text-[var(--text-charcoal)]"
                      : "bg-[var(--bg-cream)] text-[var(--text-secondary)]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <p className="text-xs font-medium uppercase tracking-[0.08em] text-[var(--text-secondary)]">
          Showing {filtered.length} of {projects.length} projects
        </p>
      </div>

      {/* Filtered Grid */}
      {filtered.length > 0 ? (
        <motion.div
          layout={!reducedMotion}
          className="grid gap-6 md:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <motion.div
                key={project.id}
                layout={!reducedMotion}
                initial={reducedMotion ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reducedMotion ? undefined : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
              >
                <ProjectPreview project={project} index={idx} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <div className="rounded-[var(--radius-md)] border border-dashed border-[var(--border-strong)] bg-[var(--bg-paper)] p-10 text-center">
          <p className="font-display text-lg font-bold text-[var(--text-charcoal)]">
            No projects in this category yet.
          </p>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Select another category to explore other published works.
          </p>
        </div>
      )}
    </div>
  );
}
