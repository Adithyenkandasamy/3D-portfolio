"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  TECHNOLOGIES,
  TECHNOLOGY_CATEGORIES,
  type TechnologyCategoryId,
} from "@/data/skills";
import { PaperCard } from "@/components/scrapbook/PaperCard";
import { EditorialLabel } from "@/components/typography/EditorialLabel";
import { WordReveal } from "@/components/typography/WordReveal";
import { TechIcon } from "@/components/skills/TechIcon";
import { EASE_EDITORIAL } from "@/lib/motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function TechnologyCategoryExplorer() {
  const [selectedCat, setSelectedCat] = useState<TechnologyCategoryId | "all">("all");
  const reducedMotion = useReducedMotion();

  const activeCategory =
    selectedCat === "all"
      ? null
      : TECHNOLOGY_CATEGORIES.find((c) => c.id === selectedCat) ?? null;

  const visibleTechs =
    selectedCat === "all"
      ? TECHNOLOGIES
      : TECHNOLOGIES.filter((t) => t.category === selectedCat);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <WordReveal
          as="h3"
          text="CATEGORY EXPLORER"
          stagger={0.045}
          className="font-display text-2xl font-bold tracking-tight text-[var(--text-charcoal)] sm:text-3xl"
        />
        {selectedCat !== "all" && (
          <button
            type="button"
            onClick={() => setSelectedCat("all")}
            className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-paper)] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.07em] text-[var(--text-charcoal)] transition-colors hover:bg-[var(--accent-yellow)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
          >
            Show All Categories
          </button>
        )}
      </div>

      {/* Category Pills */}
      <div
        role="tablist"
        aria-label="Technology categories"
        className="flex flex-wrap items-center gap-2"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedCat === "all"}
          onClick={() => setSelectedCat("all")}
          className={`rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.07em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)] ${
            selectedCat === "all"
              ? "border-[var(--text-charcoal)] bg-[var(--text-charcoal)] text-[var(--bg-paper)]"
              : "border-[var(--border-hairline)] bg-[var(--bg-paper)] text-[var(--text-secondary)] hover:text-[var(--text-charcoal)]"
          }`}
        >
          All ({TECHNOLOGIES.length})
        </button>

        {TECHNOLOGY_CATEGORIES.map((cat) => {
          const count = TECHNOLOGIES.filter((t) => t.category === cat.id).length;
          const isActive = selectedCat === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedCat(cat.id)}
              className={`rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.07em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)] ${
                isActive
                  ? "border-[var(--text-charcoal)] bg-[var(--text-charcoal)] text-[var(--bg-paper)]"
                  : "border-[var(--border-hairline)] bg-[var(--bg-paper)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-charcoal)]"
              }`}
            >
              {cat.label} ({count})
            </button>
          );
        })}
      </div>

      {/* Category Description */}
      {activeCategory && (
        <div className="flex items-center gap-3 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-paper)] px-4 py-3">
          <EditorialLabel accent={activeCategory.accent}>
            {activeCategory.label}
          </EditorialLabel>
          <p className="text-sm text-[var(--text-secondary)]">
            {activeCategory.description}
          </p>
        </div>
      )}

      {/* Technology Cards */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedCat}
          initial={reducedMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {visibleTechs.map((tech) => (
            <PaperCard key={tech.id} variant="paper" className="flex flex-col justify-between gap-3 p-4 sm:p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-cream)]">
                    <TechIcon stickerId={tech.stickerId} iconKey={tech.iconKey} size={32} />
                  </div>
                  <div>
                    <h4 className="font-display text-base font-bold text-[var(--text-charcoal)]">
                      {tech.name}
                    </h4>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.07em] text-[var(--text-secondary)]">
                      {tech.usage === "used"
                        ? "Used in projects"
                        : tech.usage === "learning"
                          ? "Currently learning"
                          : "Explored experimentally"}
                    </span>
                  </div>
                </div>
              </div>
              <p className="text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                {tech.description}
              </p>
            </PaperCard>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
