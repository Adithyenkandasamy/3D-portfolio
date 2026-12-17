"use client";

import { useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { Sticker, type StickerProps } from "@/components/stickers/Sticker";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SPRING_PLAYFUL } from "@/lib/motion";

export interface InteractiveStickerProps extends StickerProps {
  hoverLabel?: string;
}

export function InteractiveSticker({
  hoverLabel,
  rotation = 0,
  className = "",
  ...props
}: InteractiveStickerProps) {
  const reducedMotion = useReducedMotion();
  const [active, setActive] = useState(false);
  const [popping, setPopping] = useState(false);

  const magX = useMotionValue(0);
  const magY = useMotionValue(0);
  const springX = useSpring(magX, { stiffness: 280, damping: 20 });
  const springY = useSpring(magY, { stiffness: 280, damping: 20 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.16;
    magX.set(dx);
    magY.set(dy);
  };

  const handlePointerLeave = () => {
    magX.set(0);
    magY.set(0);
    setActive(false);
  };

  const handleClick = () => {
    setActive((prev) => !prev);
    if (!reducedMotion) {
      setPopping(true);
      window.setTimeout(() => setPopping(false), 320);
    }
  };

  return (
    <motion.div
      data-cursor="sticker"
      style={reducedMotion ? undefined : { x: springX, y: springY }}
      onPointerMove={handlePointerMove}
      onPointerEnter={() => setActive(true)}
      onPointerLeave={handlePointerLeave}
      onClick={handleClick}
      animate={
        popping && !reducedMotion
          ? { scale: [1, 1.15, 0.96, 1] }
          : undefined
      }
      transition={{ duration: 0.3 }}
      className={`relative inline-block cursor-pointer ${className}`}
    >
      <Sticker rotation={rotation} interactive {...props} />

      <AnimatePresence>
        {hoverLabel && active && (
          <motion.span
            initial={reducedMotion ? false : { opacity: 0, y: 4, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: 4, scale: 0.9 }}
            transition={{ ...SPRING_PLAYFUL, duration: 0.18 }}
            className="pointer-events-none absolute -top-7 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-full border border-[var(--border-strong)] bg-[var(--text-charcoal)] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.08em] text-[var(--bg-paper)] shadow-[var(--shadow-paper)]"
          >
            {hoverLabel}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
