"use client";

import { memo, useMemo, useRef, useSyncExternalStore } from "react";
import { motion, useInView } from "framer-motion";
import { Sticker, type StickerProps } from "@/components/stickers/Sticker";
import { useReducedMotion } from "@/hooks/useReducedMotion";

function subscribeVisibility(cb: () => void) {
  document.addEventListener("visibilitychange", cb);
  return () => document.removeEventListener("visibilitychange", cb);
}

function getVisibilitySnapshot() {
  return !document.hidden;
}

function getVisibilityServerSnapshot() {
  return true;
}

const IDLE_ANIMATE = { y: 0, rotate: 0 };
const IDLE_TRANSITION = { duration: 0.2 };

export interface FloatingStickerProps extends StickerProps {
  floatY?: number;
  floatDuration?: number;
}

export const FloatingSticker = memo(function FloatingSticker({
  floatY = 6,
  floatDuration = 5.5,
  rotation = 0,
  className = "",
  ...props
}: FloatingStickerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.1 });
  const isPageVisible = useSyncExternalStore(
    subscribeVisibility,
    getVisibilitySnapshot,
    getVisibilityServerSnapshot
  );
  const reducedMotion = useReducedMotion();

  const shouldAnimate = inView && isPageVisible;

  const activeAnimate = useMemo(
    () => ({
      y: [0, -floatY, 0],
      rotate: [0, rotation >= 0 ? 1.8 : -1.8, 0],
    }),
    [floatY, rotation]
  );

  const activeTransition = useMemo(
    () => ({
      duration: floatDuration,
      repeat: Infinity,
      ease: "easeInOut" as const,
    }),
    [floatDuration]
  );

  if (reducedMotion) {
    return <Sticker rotation={rotation} className={className} {...props} />;
  }

  return (
    <motion.div
      ref={ref}
      className={`inline-block ${className}`}
      animate={shouldAnimate ? activeAnimate : IDLE_ANIMATE}
      transition={shouldAnimate ? activeTransition : IDLE_TRANSITION}
    >
      <Sticker rotation={rotation} {...props} />
    </motion.div>
  );
});
