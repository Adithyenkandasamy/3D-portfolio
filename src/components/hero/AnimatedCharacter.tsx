"use client";

import { useEffect, useState } from "react";
import { motion, useAnimationControls } from "framer-motion";
import type { NameAnimationVariation } from "@/components/hero/NameAnimationController";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { EASE_EDITORIAL, SPRING_PLAYFUL } from "@/lib/motion";

export interface AnimatedCharacterProps {
  char: string;
  index: number;
  total: number;
  burstKey: number;
  variation: NameAnimationVariation;
}

export function AnimatedCharacter({
  char,
  index,
  total,
  burstKey,
  variation,
}: AnimatedCharacterProps) {
  const controls = useAnimationControls();
  const reducedMotion = useReducedMotion();
  const [settled, setSettled] = useState(false);

  // Click variation choreography (only runs on user clicks)
  useEffect(() => {
    if (burstKey === 0 || reducedMotion) return;

    const mid = (total - 1) / 2;
    const offset = index - mid;
    const isNarrow = typeof window !== "undefined" && window.innerWidth < 640;
    const spreadX = isNarrow ? 7 : 14;
    const spreadY = isNarrow ? 14 : 26;

    if (variation === "EXPLODE") {
      controls.start({
        x: [0, offset * spreadX, 0],
        y: [0, (index % 2 === 0 ? -1 : 1) * spreadY, 0],
        rotateZ: [0, offset * 10, 0],
        rotateY: [0, offset * 28, 0],
        scale: [1, 1.12, 1],
        transition: { duration: 0.65, ease: EASE_EDITORIAL },
      });
    } else if (variation === "FLIP") {
      controls.start({
        rotateY: [0, 360],
        y: [0, -10, 0],
        transition: {
          duration: 0.62,
          delay: index * 0.035,
          ease: EASE_EDITORIAL,
        },
      });
    } else if (variation === "WAVE") {
      controls.start({
        y: [0, -24, 6, 0],
        rotateZ: [0, -8, 4, 0],
        scale: [1, 1.08, 1],
        transition: {
          duration: 0.56,
          delay: index * 0.045,
          ease: EASE_EDITORIAL,
        },
      });
    } else {
      controls.start({
        scale: [1, 1.16, 0.96, 1],
        rotateX: [0, 20, 0],
        color: ["#202020", "#4B69F0", "#202020"],
        transition: {
          duration: 0.6,
          delay: Math.abs(offset) * 0.04,
          ease: EASE_EDITORIAL,
        },
      });
    }
  }, [burstKey, variation, index, total, controls, reducedMotion]);

  if (reducedMotion) {
    return <span className="inline-block">{char}</span>;
  }

  return (
    <span
      className={`inline-block align-top [perspective:600px] ${
        settled ? "overflow-visible" : "overflow-hidden"
      }`}
    >
      <motion.span
        initial={{ y: "65%", opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          duration: 0.55,
          delay: 0.14 + index * 0.032,
          ease: EASE_EDITORIAL,
        }}
        onAnimationComplete={() => setSettled(true)}
        className="inline-block"
      >
        <motion.span
          animate={controls}
          whileHover={{
            y: -6,
            rotateZ: index % 2 === 0 ? -4 : 4,
            scale: 1.08,
            color: "#4B69F0",
            transition: SPRING_PLAYFUL,
          }}
          className="inline-block origin-center will-change-transform"
        >
          {char}
        </motion.span>
      </motion.span>
    </span>
  );
}
