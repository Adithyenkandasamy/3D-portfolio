"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Sticker, type StickerProps } from "@/components/stickers/Sticker";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export interface FloatingStickerProps extends StickerProps {
  floatY?: number;
  floatDuration?: number;
}

export function FloatingSticker({
  floatY = 6,
  floatDuration = 5.5,
  rotation = 0,
  className = "",
  ...props
}: FloatingStickerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.1 });
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <Sticker rotation={rotation} className={className} {...props} />;
  }

  return (
    <motion.div
      ref={ref}
      className={`inline-block ${className}`}
      animate={
        inView
          ? {
              y: [0, -floatY, 0],
              rotate: [0, rotation >= 0 ? 1.8 : -1.8, 0],
            }
          : { y: 0, rotate: 0 }
      }
      transition={
        inView
          ? {
              duration: floatDuration,
              repeat: Infinity,
              ease: "easeInOut",
            }
          : { duration: 0.2 }
      }
    >
      <Sticker rotation={rotation} {...props} />
    </motion.div>
  );
}
