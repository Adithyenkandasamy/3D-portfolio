"use client";

import { useState } from "react";
import { TECHNOLOGIES, type Technology } from "@/data/skills";
import { PaperCard } from "@/components/scrapbook/PaperCard";
import { DecorativeArrow } from "@/components/scrapbook/DecorativeArrow";
import { Sticker } from "@/components/stickers/Sticker";
import { WordReveal } from "@/components/typography/WordReveal";
import { TechnologySticker } from "@/components/skills/TechnologySticker";
import { TechnologyDetails } from "@/components/skills/TechnologyDetails";

export function TechnologyWall() {
  const wallTechs = TECHNOLOGIES.filter((t) => t.wallFeatured);
  const [selected, setSelected] = useState<Technology>(wallTechs[0]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <WordReveal
            as="h3"
            text="THE TECH WALL"
            stagger={0.045}
            className="font-display text-2xl font-bold tracking-tight text-[var(--text-charcoal)] sm:text-3xl"
          />
          <DecorativeArrow
            variant="curved"
            width={52}
            rotation={10}
            className="hidden sm:inline-block"
          />
        </div>
        <span className="font-handwritten text-xl text-[var(--text-secondary)]">
          tap or focus any sticker to inspect
        </span>
      </div>

      <PaperCard variant="cream" withTape className="relative p-5 sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-4 -top-4 hidden lg:block"
        >
          <Sticker id="yellow-star" width={48} rotation={12} decorative />
        </div>

        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 lg:gap-4">
          {wallTechs.map((tech, idx) => (
            <TechnologySticker
              key={tech.id}
              tech={tech}
              isSelected={selected.id === tech.id}
              onSelect={setSelected}
              delay={idx * 0.03}
            />
          ))}
        </div>

        <div className="mt-6">
          <TechnologyDetails tech={selected} />
        </div>
      </PaperCard>
    </div>
  );
}
