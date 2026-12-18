"use client";

import { FUN_FACTS_SECTION } from "@/data/about";
import { ScrapbookNote } from "@/components/scrapbook/ScrapbookNote";
import { Sticker } from "@/components/stickers/Sticker";
import { EditorialLabel } from "@/components/typography/EditorialLabel";

export function FunFactNotes() {
  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3">
        <EditorialLabel accent="neutral">Quick Notes</EditorialLabel>
        <span className="font-handwritten text-xl text-[var(--text-secondary)]">
          little reminders &amp; principles
        </span>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {FUN_FACTS_SECTION.notes.map((note, idx) => (
          <ScrapbookNote
            key={note.id}
            tone={note.tone}
            rotation={note.rotation}
            animationDelay={idx * 0.07}
            className="flex min-h-[132px] flex-col justify-between"
          >
            <div className="flex items-start justify-between gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.08em] opacity-60">
                Note 0{idx + 1}
              </span>
              {note.stickerId && (
                <Sticker
                  id={note.stickerId}
                  width={36}
                  rotation={note.rotation * -2}
                  decorative
                  interactive={false}
                />
              )}
            </div>

            <p className="font-handwritten mt-3 text-2xl font-bold leading-snug text-[var(--text-charcoal)]">
              {note.text}
            </p>
          </ScrapbookNote>
        ))}
      </div>
    </div>
  );
}
