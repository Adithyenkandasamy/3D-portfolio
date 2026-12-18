"use client";

import { useState } from "react";
import Image from "next/image";
import { Award, Camera } from "lucide-react";
import { HACKATHONS } from "@/data/journey";
import { PaperCard } from "@/components/scrapbook/PaperCard";
import { Sticker } from "@/components/stickers/Sticker";
import { EditorialLabel } from "@/components/typography/EditorialLabel";
import { WordReveal } from "@/components/typography/WordReveal";
import {
  ImageLightboxModal,
  type LightboxImage,
} from "@/components/ui/ImageLightboxModal";

export function HackathonsShowcase() {
  const [lightbox, setLightbox] = useState<LightboxImage | null>(null);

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
          hackathons &amp; sprint challenges · tap certificates to inspect
        </span>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {HACKATHONS.map((event, idx) => (
          <PaperCard
            key={event.id}
            variant="paper"
            rotation={idx % 2 === 0 ? -0.9 : 0.9}
            withTape
            className="flex flex-col justify-between gap-4"
          >
            <div>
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
            </div>

            {/* Interactive Sticker-Framed Certificate & Group Photo Thumbnails */}
            {(event.certificateSrc || event.photoSrc) && (
              <div className="grid grid-cols-2 gap-3 border-t border-dashed border-[var(--border-hairline)] pt-4">
                {event.certificateSrc && (
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox({
                        src: event.certificateSrc!,
                        alt: `${event.eventName} certificate`,
                        caption: `${event.eventName} — Certificate (${event.projectName})`,
                      })
                    }
                    className="group relative flex flex-col gap-1.5 rounded-[var(--radius-sm)] border-2 border-[var(--bg-paper)] bg-[var(--bg-cream)] p-2 text-left shadow-[var(--shadow-sticker)] transition-transform duration-200 hover:-translate-y-1 hover:-rotate-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-cobalt)]"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm bg-[var(--bg-paper)]">
                      <Image
                        src={event.certificateSrc}
                        alt={`${event.eventName} certificate`}
                        fill
                        sizes="(max-width: 768px) 45vw, 240px"
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.08em] text-[var(--accent-cobalt)]">
                      <Award className="h-3 w-3 shrink-0" aria-hidden="true" />
                      <span>Certificate</span>
                    </span>
                  </button>
                )}

                {event.photoSrc && (
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox({
                        src: event.photoSrc!,
                        alt: `${event.eventName} team group photograph`,
                        caption: `${event.eventName} — Team Photo`,
                      })
                    }
                    className="group relative flex flex-col gap-1.5 rounded-[var(--radius-sm)] border-2 border-[var(--bg-paper)] bg-[var(--bg-cream)] p-2 text-left shadow-[var(--shadow-sticker)] transition-transform duration-200 hover:-translate-y-1 hover:rotate-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-cobalt)]"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm bg-[var(--bg-paper)]">
                      <Image
                        src={event.photoSrc}
                        alt={`${event.eventName} team photograph`}
                        fill
                        sizes="(max-width: 768px) 45vw, 240px"
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.08em] text-[var(--text-charcoal)]">
                      <Camera className="h-3 w-3 shrink-0" aria-hidden="true" />
                      <span>Team Photo</span>
                    </span>
                  </button>
                )}
              </div>
            )}
          </PaperCard>
        ))}
      </div>

      <ImageLightboxModal
        image={lightbox}
        onClose={() => setLightbox(null)}
      />
    </div>
  );
}
