"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { WORKFLOW_STEPS } from "@/data/skills";
import { PaperCard } from "@/components/scrapbook/PaperCard";
import { Sticker } from "@/components/stickers/Sticker";
import { EditorialLabel } from "@/components/typography/EditorialLabel";
import { WordReveal } from "@/components/typography/WordReveal";
import { EDITORIAL_REVEAL, SPRING_PLAYFUL } from "@/lib/motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function DevelopmentWorkflow() {
  const [activeIdx, setActiveIdx] = useState(0);
  const reducedMotion = useReducedMotion();

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <WordReveal
          as="h3"
          text="FROM IDEA TO IMPLEMENTATION."
          stagger={0.045}
          className="font-display text-2xl font-bold tracking-tight text-[var(--text-charcoal)] sm:text-3xl"
        />
        <span className="font-handwritten text-xl text-[var(--text-secondary)]">
          how I build software
        </span>
      </div>

      {/* Horizontal on Desktop (5 cols), Vertical on Mobile */}
      <div className="grid gap-4 lg:grid-cols-5">
        {WORKFLOW_STEPS.map((item, idx) => {
          const isActive = idx === activeIdx;
          return (
            <motion.div
              key={item.step}
              variants={reducedMotion ? undefined : EDITORIAL_REVEAL}
              initial={reducedMotion ? false : "hidden"}
              whileInView={reducedMotion ? undefined : "visible"}
              viewport={{ once: true, amount: 0.2 }}
              custom={idx * 0.06}
              whileHover={
                reducedMotion
                  ? undefined
                  : { y: -4, transition: SPRING_PLAYFUL }
              }
              className="relative flex items-stretch"
            >
              <button
                type="button"
                onClick={() => setActiveIdx(idx)}
                onFocus={() => setActiveIdx(idx)}
                aria-pressed={isActive}
                className="w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)] rounded-[var(--radius-md)]"
              >
                <PaperCard
                  variant={isActive ? "paper" : "cream"}
                  className={`flex h-full flex-col justify-between gap-4 p-5 transition-colors ${
                    isActive
                      ? "border-[var(--accent-cobalt)] shadow-[var(--shadow-sticker)]"
                      : ""
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <EditorialLabel accent={item.accent}>{item.step}</EditorialLabel>
                    <Sticker
                      id={item.stickerId}
                      width={40}
                      decorative
                      interactive={false}
                    />
                  </div>
                  <div>
                    <h4 className="font-display text-base font-bold tracking-tight text-[var(--text-charcoal)]">
                      {item.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                      {item.description}
                    </p>
                  </div>
                </PaperCard>
              </button>

              {idx < WORKFLOW_STEPS.length - 1 && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none hidden items-center justify-center pl-2 text-[var(--text-secondary)] lg:flex"
                >
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
