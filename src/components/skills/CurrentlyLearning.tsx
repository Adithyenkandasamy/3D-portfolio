"use client";

import { LEARNING_TOPICS } from "@/data/skills";
import { ScrapbookNote } from "@/components/scrapbook/ScrapbookNote";
import { Sticker } from "@/components/stickers/Sticker";
import { EditorialLabel } from "@/components/typography/EditorialLabel";
import { WordReveal } from "@/components/typography/WordReveal";

export function CurrentlyLearning() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <WordReveal
          as="h3"
          text="CURRENTLY EXPLORING."
          stagger={0.045}
          className="font-display text-2xl font-bold tracking-tight text-[var(--text-charcoal)] sm:text-3xl"
        />
        <span className="font-handwritten text-xl text-[var(--text-secondary)]">
          learning journal &amp; active focus
        </span>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {LEARNING_TOPICS.map((topic, idx) => (
          <ScrapbookNote
            key={topic.id}
            tone={idx % 3 === 0 ? "yellow" : idx % 3 === 1 ? "beige" : "blue"}
            rotation={topic.rotation}
            animationDelay={idx * 0.06}
            className="flex flex-col justify-between gap-4"
          >
            <div className="flex items-start justify-between gap-3">
              <EditorialLabel accent={topic.accent}>Exploring</EditorialLabel>
              <Sticker id={topic.stickerId} width={44} decorative interactive={false} />
            </div>
            <div>
              <h4 className="font-display text-lg font-bold text-[var(--text-charcoal)]">
                {topic.title}
              </h4>
              <p className="mt-1 text-sm leading-relaxed text-[var(--text-charcoal)]/80">
                {topic.note}
              </p>
            </div>
          </ScrapbookNote>
        ))}
      </div>
    </div>
  );
}
