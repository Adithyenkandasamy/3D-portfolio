"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { EXPLORATION_SECTION } from "@/data/about";
import { PaperCard } from "@/components/scrapbook/PaperCard";
import { Sticker } from "@/components/stickers/Sticker";
import { EditorialLabel } from "@/components/typography/EditorialLabel";
import { WordReveal } from "@/components/typography/WordReveal";
import { SPRING_PLAYFUL } from "@/lib/motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function AboutInterests() {
  const reducedMotion = useReducedMotion();
  const [selectedId, setSelectedId] = useState<string>(
    EXPLORATION_SECTION.topics[0]?.id ?? ""
  );

  const selectedTopic =
    EXPLORATION_SECTION.topics.find((t) => t.id === selectedId) ??
    EXPLORATION_SECTION.topics[0];

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <WordReveal
          as="h3"
          text={EXPLORATION_SECTION.title}
          stagger={0.04}
          className="font-display text-2xl font-bold tracking-tight text-[var(--text-charcoal)] sm:text-3xl lg:text-4xl"
        />
        <p className="max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
          {EXPLORATION_SECTION.subtitle}
        </p>
      </div>

      {/* Interactive Interest Pills / Cards */}
      <div className="flex flex-wrap gap-3.5">
        {EXPLORATION_SECTION.topics.map((topic) => {
          const isActive = topic.id === selectedTopic?.id;
          return (
            <motion.button
              key={topic.id}
              type="button"
              onClick={() => setSelectedId(topic.id)}
              onMouseEnter={() => setSelectedId(topic.id)}
              aria-pressed={isActive}
              style={reducedMotion ? undefined : { rotate: topic.rotation }}
              whileHover={
                reducedMotion
                  ? undefined
                  : {
                      scale: 1.04,
                      rotate: 0,
                      y: -3,
                      transition: SPRING_PLAYFUL,
                    }
              }
              whileTap={reducedMotion ? undefined : { scale: 0.97 }}
              className={`inline-flex items-center gap-2.5 rounded-full border px-4 py-2 text-left transition-shadow duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-cobalt)] ${
                isActive
                  ? "border-[var(--text-charcoal)] bg-[var(--text-charcoal)] text-[var(--bg-paper)] shadow-[var(--shadow-sticker)]"
                  : "border-[var(--border-hairline)] bg-[var(--bg-paper)] text-[var(--text-charcoal)] shadow-[var(--shadow-paper)] hover:border-[var(--border-strong)]"
              }`}
            >
              <Sticker
                id={topic.stickerId}
                width={28}
                decorative
                interactive={false}
              />
              <span className="text-xs font-bold uppercase tracking-[0.06em] sm:text-sm">
                {topic.label}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Active Topic Explanation Card */}
      {selectedTopic && (
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedTopic.id}
            initial={reducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
            transition={reducedMotion ? { duration: 0 } : SPRING_PLAYFUL}
            className="max-w-2xl"
          >
            <PaperCard
              variant="cream"
              rotation={-0.5}
              className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5"
            >
              <div className="shrink-0">
                <Sticker
                  id={selectedTopic.stickerId}
                  width={56}
                  rotation={-4}
                  decorative
                  interactive={false}
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <EditorialLabel accent={selectedTopic.accent}>
                    Exploring
                  </EditorialLabel>
                  <h4 className="font-display text-lg font-bold text-[var(--text-charcoal)]">
                    {selectedTopic.label}
                  </h4>
                </div>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  {selectedTopic.description}
                </p>
              </div>
            </PaperCard>
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  );
}
