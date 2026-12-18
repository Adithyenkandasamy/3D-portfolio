"use client";

import { TECHNICAL_ACTIVITIES } from "@/data/journey";
import { PaperCard } from "@/components/scrapbook/PaperCard";
import { ScrapbookNote } from "@/components/scrapbook/ScrapbookNote";
import { Sticker } from "@/components/stickers/Sticker";
import { EditorialLabel } from "@/components/typography/EditorialLabel";
import { WordReveal } from "@/components/typography/WordReveal";

export function TechnicalActivities() {
  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <WordReveal
          as="h3"
          text="MORE THAN JUST INTERNSHIPS."
          stagger={0.045}
          className="font-display text-2xl font-bold tracking-tight text-[var(--text-charcoal)] sm:text-3xl"
        />
        <span className="font-handwritten text-xl text-[var(--text-secondary)]">
          workshops, community &amp; experiments
        </span>
      </div>

      {TECHNICAL_ACTIVITIES.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TECHNICAL_ACTIVITIES.map((activity, idx) => (
            <PaperCard
              key={activity.id}
              variant="paper"
              rotation={idx % 2 === 0 ? -1 : 1}
              animationDelay={idx * 0.06}
              className="flex flex-col justify-between gap-4"
            >
              <div className="flex items-start justify-between gap-3">
                <EditorialLabel accent="sage">{activity.category}</EditorialLabel>
                <Sticker id={activity.stickerId} width={48} decorative />
              </div>
              <div>
                <h4 className="font-display text-lg font-bold text-[var(--text-charcoal)]">
                  {activity.title}
                </h4>
                <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                  {activity.period}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {activity.description}
                </p>
              </div>
            </PaperCard>
          ))}
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          <ScrapbookNote tone="blue" rotation={-1}>
            <div className="flex items-start justify-between gap-3">
              <EditorialLabel accent="neutral">Editable Slot</EditorialLabel>
              <Sticker id="notebook-pen" width={48} rotation={8} decorative />
            </div>
            <p className="font-handwritten mt-3 text-2xl font-bold text-[var(--text-charcoal)]">
              Workshops, Mentoring &amp; Community
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-charcoal)]/80">
              Add verified workshops, mentoring sessions, or collaborative projects to{" "}
              <code className="rounded bg-[var(--bg-paper)]/70 px-1.5 py-0.5 text-xs">
                TECHNICAL_ACTIVITIES
              </code>{" "}
              in <code className="text-xs">src/data/journey.ts</code>.
            </p>
          </ScrapbookNote>

          <ScrapbookNote tone="beige" rotation={1.2}>
            <div className="flex items-start justify-between gap-3">
              <EditorialLabel accent="sage">Always Exploring</EditorialLabel>
              <Sticker id="rocket" width={44} rotation={-8} decorative />
            </div>
            <p className="font-handwritten mt-3 text-2xl font-bold text-[var(--text-charcoal)]">
              Hands-on Research &amp; Prototypes
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-charcoal)]/80">
              No fabricated events or unverified claims are displayed here — only confirmed
              activities will appear as cards.
            </p>
          </ScrapbookNote>
        </div>
      )}
    </div>
  );
}
