"use client";

import { HACKATHONS } from "@/data/journey";
import { PaperCard } from "@/components/scrapbook/PaperCard";
import { Polaroid } from "@/components/scrapbook/Polaroid";
import { Sticker } from "@/components/stickers/Sticker";
import { EditorialLabel } from "@/components/typography/EditorialLabel";
import { WordReveal } from "@/components/typography/WordReveal";

export function HackathonsShowcase() {
  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <WordReveal
            as="h3"
            text="BUILT UNDER PRESSURE."
            stagger={0.045}
            className="font-display text-2xl font-bold tracking-tight text-[var(--text-charcoal)] sm:text-3xl"
          />
          <Sticker
            id="red-lightning-bolt"
            width={34}
            rotation={10}
            decorative
            interactive={false}
          />
        </div>
        <span className="font-handwritten text-xl text-[var(--text-secondary)]">
          hackathons &amp; sprint challenges
        </span>
      </div>

      {HACKATHONS.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2">
          {HACKATHONS.map((event, idx) => (
            <PaperCard
              key={event.id}
              variant="paper"
              rotation={idx % 2 === 0 ? -1.2 : 1.2}
              withTape
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <EditorialLabel accent="coral">{event.date}</EditorialLabel>
                {event.result && (
                  <EditorialLabel accent="yellow">{event.result}</EditorialLabel>
                )}
              </div>
              <h4 className="font-display mt-3 text-xl font-bold text-[var(--text-charcoal)]">
                {event.eventName}
              </h4>
              <p className="text-xs font-medium uppercase tracking-[0.06em] text-[var(--text-secondary)]">
                {event.organizer}
                {event.location ? ` · ${event.location}` : ""}
              </p>
              <p className="mt-3 text-sm font-semibold text-[var(--accent-cobalt)]">
                Project: {event.projectName}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {event.description}
              </p>
              {event.photoSrc && (
                <div className="mt-4">
                  <Polaroid
                    src={event.photoSrc}
                    alt={`${event.eventName} photograph`}
                    caption={event.projectName}
                    aspect="square"
                    withTape={false}
                  />
                </div>
              )}
            </PaperCard>
          ))}
        </div>
      ) : (
        <PaperCard
          variant="cream"
          rotation={-0.6}
          className="flex flex-col items-start justify-between gap-6 border-dashed sm:flex-row sm:items-center"
        >
          <div className="space-y-2">
            <EditorialLabel accent="coral">Event Pass Slot</EditorialLabel>
            <h4 className="font-display text-xl font-bold text-[var(--text-charcoal)]">
              Hackathon &amp; Innovation Event Passes
            </h4>
            <p className="max-w-xl text-sm leading-relaxed text-[var(--text-secondary)]">
              Verified hackathon entries, project outcomes, and event photographs can be
              added to <code className="rounded bg-[var(--bg-paper)] px-1.5 py-0.5 text-xs">src/data/journey.ts</code>{" "}
              (<code className="text-xs">HACKATHONS</code>) without changing layout code.
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <Sticker id="vintage-postage-stamp-frame" width={78} rotation={-6} decorative />
            <Sticker id="camera" width={70} rotation={8} decorative />
          </div>
        </PaperCard>
      )}
    </div>
  );
}
