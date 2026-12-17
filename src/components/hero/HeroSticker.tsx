"use client";

import { useRef } from "react";
import { motion, motionValue, type MotionValue, useInView, useTransform } from "framer-motion";
import { Sticker } from "@/components/stickers/Sticker";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { StickerId } from "@/types/assets";

export interface HeroStickerProps {
  id: StickerId;
  width: number;
  rotation?: number;
  animationDelay?: number;
  floatDuration?: number;
  floatY?: number;
  pointerX?: MotionValue<number>;
  pointerY?: MotionValue<number>;
  parallaxStrength?: number;
  decorative?: boolean;
  priority?: boolean;
  className?: string;
}

export function HeroSticker({
  id,
  width,
  rotation = 0,
  animationDelay = 0,
  floatDuration = 0,
  floatY = 6,
  pointerX,
  pointerY,
  parallaxStrength = 10,
  decorative = true,
  priority = false,
  className = "",
}: HeroStickerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.1 });
  const reducedMotion = useReducedMotion();

  const xOffset = useTransform(pointerX ?? FALLBACK_MV, [-0.5, 0.5], [-parallaxStrength, parallaxStrength]);
  const yOffset = useTransform(pointerY ?? FALLBACK_MV, [-0.5, 0.5], [-parallaxStrength, parallaxStrength]);

  const shouldFloat = floatDuration > 0 && !reducedMotion && inView;

  return (
    <motion.div
      ref={ref}
      className={className}
      style={
        !reducedMotion && pointerX && pointerY
          ? { x: xOffset, y: yOffset }
          : undefined
      }
    >
      <motion.div
        animate={
          shouldFloat
            ? {
                y: [0, -floatY, 0],
                rotate: [0, rotation >= 0 ? 1.5 : -1.5, 0],
              }
            : undefined
        }
        transition={
          shouldFloat
            ? {
                duration: floatDuration,
                repeat: Infinity,
                ease: "easeInOut",
              }
            : undefined
        }
      >
        <Sticker
          id={id}
          width={width}
          rotation={rotation}
          animationDelay={animationDelay}
          decorative={decorative}
          priority={priority}
        />
      </motion.div>
    </motion.div>
  );
}

const FALLBACK_MV = motionValue(0);
