"use client";

import { motion } from "framer-motion";
import type { PersonalityTrait } from "@/data/about";
import { PaperCard } from "@/components/scrapbook/PaperCard";
import { Sticker } from "@/components/stickers/Sticker";
import { EditorialLabel } from "@/components/typography/EditorialLabel";
import { SPRING_PLAYFUL } from "@/lib/motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export interface PersonalityItemProps {
  trait: PersonalityTrait;
  index: number;
}

export function PersonalityItem({ trait, index }: PersonalityItemProps) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      whileHover={
        reducedMotion
          ? undefined
          : {
              y: -4,
              rotate: trait.rotation > 0 ? 0.5 : -0.5,
              transition: SPRING_PLAYFUL,
            }
      }
      className="h-full"
    >
      <PaperCard
        variant={trait.tone}
        rotation={trait.rotation}
        withTape={index % 2 === 0}
        animationDelay={index * 0.07}
        className="flex h-full flex-col justify-between gap-4 p-5 sm:p-6"
      >
        <div className="flex items-start justify-between gap-3">
          <EditorialLabel accent={trait.accent}>
            0{index + 1}
          </EditorialLabel>
          <Sticker
            id={trait.stickerId}
            width={62}
            rotation={trait.rotation * -2.5}
            decorative
          />
        </div>

        <div className="space-y-1.5">
          <h4 className="font-display text-lg font-bold tracking-tight text-[var(--text-charcoal)]">
            {trait.title}
          </h4>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            {trait.description}
          </p>
        </div>
      </PaperCard>
    </motion.div>
  );
}
