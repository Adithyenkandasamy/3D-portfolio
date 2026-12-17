"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Experiment, ExperimentCategory } from "@/data/experiments";
import { ExperimentPreview } from "@/components/playground/ExperimentPreview";
import { EASE_EDITORIAL } from "@/lib/motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function ExperimentFilters({
  experiments,
  categories,
}: {
  experiments: Experiment[];
  categories: ExperimentCategory[];
}) {
  const [selected, setSelected] = useState<"ALL" | ExperimentCategory>("ALL");
  const reducedMotion = useReducedMotion();

  const filtered =
    selected === "ALL"
      ? experiments
      : experiments.filter((e) => e.category === selected);

  const tabs: ("ALL" | ExperimentCategory)[] = ["ALL", ...categories];

  return (
    <div className="space-y-6">
      <div
        role="tablist"
        aria-label="Filter experiments by category"
        className="flex flex-wrap items-center gap-2 border-b border-[var(--border-hairline)] pb-4"
      >
        {tabs.map((tab) => {
          const count =
            tab === "ALL"
              ? experiments.length
              : experiments.filter((e) => e.category === tab).length;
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
                  : "border-[var(--border-hairline)] bg-[var(--bg-paper)] text-[var(--text-secondary)] hover:text-[var(--text-charcoal)]"
              }`}
            >
              <span>{tab === "ALL" ? "All Experiments" : tab}</span>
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

      <motion.div layout={!reducedMotion} className="grid gap-5 sm:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {filtered.map((exp, idx) => (
            <motion.div
              key={exp.id}
              layout={!reducedMotion}
              initial={reducedMotion ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reducedMotion ? undefined : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
            >
              <ExperimentPreview experiment={exp} index={idx} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
