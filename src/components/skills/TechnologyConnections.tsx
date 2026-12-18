"use client";

import { ArrowRight } from "lucide-react";
import { TECHNOLOGY_CONNECTIONS } from "@/data/skills";
import { PaperCard } from "@/components/scrapbook/PaperCard";
import { Sticker } from "@/components/stickers/Sticker";
import { WordReveal } from "@/components/typography/WordReveal";

export function TechnologyConnections() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <WordReveal
          as="h3"
          text="HOW THE PIECES CONNECT."
          stagger={0.045}
          className="font-display text-2xl font-bold tracking-tight text-[var(--text-charcoal)] sm:text-3xl"
        />
        <span className="font-handwritten text-xl text-[var(--text-secondary)]">
          real usage across projects
        </span>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {TECHNOLOGY_CONNECTIONS.map((conn, idx) => (
          <PaperCard
            key={conn.id}
            variant={idx % 2 === 0 ? "paper" : "cream"}
            animationDelay={idx * 0.05}
            className="flex flex-col justify-between gap-3 p-5"
          >
            <div className="flex items-center gap-2.5">
              {conn.fromSticker && (
                <Sticker
                  id={conn.fromSticker}
                  width={34}
                  decorative
                  interactive={false}
                />
              )}
              <span className="font-display text-sm font-bold text-[var(--text-charcoal)]">
                {conn.from}
              </span>
              <ArrowRight
                className="h-3.5 w-3.5 shrink-0 text-[var(--accent-cobalt)]"
                aria-hidden="true"
              />
              <span className="text-sm font-semibold text-[var(--accent-cobalt)]">
                {conn.to}
              </span>
            </div>
            <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
              {conn.context}
            </p>
          </PaperCard>
        ))}
      </div>
    </div>
  );
}
