"use client";

import { motion } from "framer-motion";
import { EXPLORATION_SECTION } from "@/data/about";
import { EditorialLabel } from "@/components/typography/EditorialLabel";
import { WordReveal } from "@/components/typography/WordReveal";
import { Sticker } from "@/components/stickers/Sticker";
import { EDITORIAL_REVEAL, SPRING_PLAYFUL } from "@/lib/motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function ExplorationTags() {
  const reducedMotion = useReducedMotion();

  return (
    <div className="relative rounded-[var(--radius-lg)] border border-[var(--border-hairline)] bg-[var(--bg-paper)] p-6 shadow-[var(--shadow-paper)] sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <WordReveal
          as="h3"
          text={EXPLORATION_SECTION.title}
          stagger={0.04}
          className="font-display text-xl font-bold tracking-tight text-[var(--text-charcoal)] sm:text-2xl"
        />
        <Sticker
          id="doodle-circle"
          width={68}
          rotation={-8}
          decorative
          interactive={false}
          className="hidden sm:inline-block"
        />
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3.5 sm:gap-4">
        {EXPLORATION_SECTION.topics.map((topic, index) => (
          <motion.div
            key={topic.id}
            style={{ rotate: topic.rotation }}
            variants={reducedMotion ? undefined : EDITORIAL_REVEAL}
            initial={reducedMotion ? false : "hidden"}
            whileInView={reducedMotion ? undefined : "visible"}
            viewport={{ once: true, amount: 0.2 }}
            custom={index * 0.05}
            whileHover={
              reducedMotion
                ? undefined
                : {
                    scale: 1.05,
                    rotate: 0,
                    y: -2,
                    transition: SPRING_PLAYFUL,
                  }
            }
          >
            <EditorialLabel
              accent={topic.accent}
              className="px-4 py-2 text-xs shadow-[var(--shadow-paper)] sm:text-[13px]"
            >
              {topic.label}
            </EditorialLabel>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
