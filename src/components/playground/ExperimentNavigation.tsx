import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Experiment } from "@/data/experiments";

export function ExperimentNavigation({
  prev,
  next,
}: {
  prev: Experiment | null;
  next: Experiment | null;
}) {
  return (
    <nav
      aria-label="Experiment navigation"
      className="border-t border-[var(--border-hairline)] pt-10"
    >
      <div className="grid gap-4 sm:grid-cols-3 sm:items-center">
        <div>
          {prev && (
            <Link
              href={`/playground/${prev.slug}`}
              className="group flex flex-col gap-1 rounded-[var(--radius-md)] border border-[var(--border-hairline)] bg-[var(--bg-paper)] p-4 shadow-[var(--shadow-paper)] transition-colors hover:border-[var(--border-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
            >
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--text-secondary)]">
                <ArrowLeft
                  className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1"
                  aria-hidden="true"
                />
                Previous Experiment
              </span>
              <span className="font-display text-sm font-bold text-[var(--text-charcoal)]">
                {prev.name}
              </span>
            </Link>
          )}
        </div>

        <div className="flex justify-center">
          <Link
            href="/#playground"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-paper)] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--text-charcoal)] transition-colors hover:bg-[var(--accent-yellow)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
          >
            Back to Playground
          </Link>
        </div>

        <div className="sm:text-right">
          {next && (
            <Link
              href={`/playground/${next.slug}`}
              className="group flex flex-col gap-1 rounded-[var(--radius-md)] border border-[var(--border-hairline)] bg-[var(--bg-paper)] p-4 shadow-[var(--shadow-paper)] transition-colors hover:border-[var(--border-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)] sm:items-end"
            >
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--text-secondary)]">
                Next Experiment
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
              <span className="font-display text-sm font-bold text-[var(--text-charcoal)]">
                {next.name}
              </span>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
