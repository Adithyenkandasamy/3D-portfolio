"use client";

import { AnimatePresence, motion } from "framer-motion";
import { AnimatedCharacter } from "@/components/hero/AnimatedCharacter";
import { BrandEmblem } from "@/components/hero/BrandEmblem";
import { useNameAnimationController } from "@/components/hero/NameAnimationController";
import { Sticker } from "@/components/stickers/Sticker";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { EASE_EDITORIAL, SPRING_PLAYFUL } from "@/lib/motion";

const LETTERS = Array.from("ADITHYEN");

const BURST_SPARKLES = [
  { id: "yellow-star" as const, x: -24, y: -32, rot: -18, w: 30 },
  { id: "blue-sparkle" as const, x: 48, y: -36, rot: 20, w: 28 },
  { id: "red-lightning-bolt" as const, x: 92, y: -20, rot: 14, w: 24 },
];

export function InteractiveName() {
  const { activeVariation, burstKey, hasInteracted, trigger } =
    useNameAnimationController();
  const reducedMotion = useReducedMotion();

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      trigger();
    }
  };

  return (
    <div className="relative inline-flex flex-col items-start">
      <div
        role="button"
        tabIndex={0}
        onClick={trigger}
        onKeyDown={handleKeyDown}
        aria-label="ADITHYEN®, click to trigger interactive brand animation"
        className="group relative inline-flex cursor-pointer select-text flex-nowrap items-center gap-1.5 rounded-[var(--radius-md)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--bg-cream)] sm:gap-2"
      >
        {/* Circular A Brand Emblem with circular formation effect */}
        <BrandEmblem
          size="sm"
          burstKey={burstKey}
          className="mr-1 sm:mr-1.5"
        />

        {/* Character-by-character interactive letters */}
        <span className="relative inline-flex items-start">
          {LETTERS.map((char, index) => (
            <AnimatedCharacter
              key={index}
              char={char}
              index={index}
              total={LETTERS.length}
              burstKey={burstKey}
              variation={activeVariation}
            />
          ))}

          {/* Separate delayed ® mark */}
          <motion.sup
            initial={reducedMotion ? false : { opacity: 0, scale: 0.4, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={
              reducedMotion
                ? { duration: 0 }
                : { ...SPRING_PLAYFUL, delay: 0.56 }
            }
            className="ml-1 mt-2 text-[0.22em] font-bold tracking-normal text-[var(--accent-cobalt)]"
          >
            ®
          </motion.sup>
          <span>.</span>

          {/* Highlight sweep across name on click */}
          {burstKey > 0 && !reducedMotion && (
            <motion.span
              key={`sweep-${burstKey}`}
              aria-hidden="true"
              initial={{ x: "-20%", opacity: 0 }}
              animate={{ x: "110%", opacity: [0, 0.7, 0] }}
              transition={{ duration: 0.6, delay: 0.15, ease: EASE_EDITORIAL }}
              className="pointer-events-none absolute inset-y-0 left-0 w-16 -skew-x-12 bg-gradient-to-r from-transparent via-[var(--accent-yellow)]/60 to-transparent"
            />
          )}
        </span>

        {/* Bursting decorative stars/sparkles on click */}
        {burstKey > 0 && !reducedMotion && (
          <div
            key={`burst-${burstKey}`}
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          >
            {BURST_SPARKLES.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ x: 0, y: 0, scale: 0.2, opacity: 1, rotate: 0 }}
                animate={{
                  x: item.x * 1.4,
                  y: item.y * 1.2,
                  scale: [0.3, 1.15, 0],
                  opacity: [1, 1, 0],
                  rotate: item.rot,
                }}
                transition={{ duration: 0.7, delay: idx * 0.04, ease: "easeOut" }}
                className="absolute"
              >
                <Sticker id={item.id} width={item.w} decorative interactive={false} />
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Hint removed after first interaction; shows active variation pill briefly */}
      <AnimatePresence mode="wait">
        {!hasInteracted ? (
          <motion.span
            key="hint"
            initial={reducedMotion ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: 0.25, delay: 0.7 }}
            className="font-handwritten mt-1.5 inline-flex items-center gap-1.5 text-lg text-[var(--accent-cobalt)] sm:text-xl"
          >
            <span>CLICK MY NAME ✳</span>
          </motion.span>
        ) : (
          <motion.span
            key={`mode-${burstKey}`}
            initial={reducedMotion ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="mt-1.5 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--accent-cobalt)]"
          >
            <span>Mode: {activeVariation} · Click again</span>
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}
