"use client";

import { motion } from "framer-motion";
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
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <Sticker rotation={rotation} className={className} {...props} />;
  }

  return (
    <motion.div
      className={`inline-block ${className}`}
      animate={{
        y: [0, -floatY, 0],
        rotate: [0, rotation >= 0 ? 1.8 : -1.8, 0],
      }}
      transition={{
        duration: floatDuration,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <Sticker rotation={rotation} {...props} />
    </motion.div>
  );
}
