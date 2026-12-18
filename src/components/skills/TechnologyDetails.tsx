"use client";

import { ExternalLink } from "lucide-react";
import type { Technology } from "@/data/skills";
import { EditorialLabel } from "@/components/typography/EditorialLabel";
import { TechIcon } from "@/components/skills/TechIcon";

const USAGE_LABELS = {
  used: { label: "Used in Projects", accent: "sage" as const },
  learning: { label: "Currently Learning", accent: "yellow" as const },
  exploring: { label: "Explored Experimentally", accent: "pink" as const },
};

export function TechnologyDetails({ tech }: { tech: Technology }) {
  const usageInfo = USAGE_LABELS[tech.usage];

  return (
    <div
      role="region"
      aria-live="polite"
      aria-label={`Details for ${tech.name}`}
      className="flex flex-col justify-between gap-4 rounded-[var(--radius-md)] border border-[var(--border-strong)] bg-[var(--bg-paper)] p-5 shadow-[var(--shadow-paper)] sm:flex-row sm:items-center sm:p-6"
    >
      <div className="flex items-start gap-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-cream)]">
          <TechIcon stickerId={tech.stickerId} iconKey={tech.iconKey} size={46} />
        </div>

        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <h4 className="font-display text-lg font-bold text-[var(--text-charcoal)] sm:text-xl">
              {tech.name}
            </h4>
            <EditorialLabel accent={usageInfo.accent}>
              {usageInfo.label}
            </EditorialLabel>
          </div>
          <p className="max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
            {tech.description}
          </p>
          {tech.projectRefs && tech.projectRefs.length > 0 && (
            <p className="text-xs text-[var(--text-charcoal)]">
              <span className="font-semibold uppercase tracking-[0.06em] text-[var(--text-secondary)]">
                Context:{" "}
              </span>
              {tech.projectRefs.join(" · ")}
            </p>
          )}
        </div>
      </div>

      {tech.docsUrl && (
        <a
          href={tech.docsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-[var(--border-hairline)] bg-[var(--bg-cream)] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.07em] text-[var(--text-charcoal)] transition-colors hover:bg-[var(--accent-yellow)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)] sm:self-center"
        >
          <span>Docs</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      )}
    </div>
  );
}
