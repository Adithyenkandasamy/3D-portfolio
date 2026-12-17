"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type CursorMode = "default" | "link" | "project" | "sticker";

export function CustomStickerCursor() {
  const reducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");
  const [pressed, setPressed] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const x = useSpring(rawX, { stiffness: 450, damping: 32, mass: 0.45 });
  const y = useSpring(rawY, { stiffness: 450, damping: 32, mass: 0.45 });

  useEffect(() => {
    if (reducedMotion) return;
    const mq = window.matchMedia("(pointer: fine) and (hover: hover)");
    if (!mq.matches) return;

    const enableTimer = window.setTimeout(() => setEnabled(true), 0);
    document.documentElement.classList.add("custom-cursor-active");

    const onMove = (e: PointerEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);
    };

    const onOver = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest("[data-cursor='project']")) {
        setMode("project");
      } else if (target.closest("[data-cursor='sticker']")) {
        setMode("sticker");
      } else if (target.closest("a, button, [role='tab'], [role='button']")) {
        setMode("link");
      } else {
        setMode("default");
      }
    };

    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => setVisible(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.clearTimeout(enableTimer);
      document.documentElement.classList.remove("custom-cursor-active");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [rawX, rawY, reducedMotion]);

  if (!enabled || reducedMotion || !visible) return null;

  const scale = pressed
    ? 0.82
    : mode === "link"
      ? 1.2
      : mode === "sticker"
        ? 1.28
        : 1;

  const rotate = mode === "sticker" ? 12 : mode === "link" ? -6 : 0;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y }}
      className="pointer-events-none fixed left-0 top-0 z-[9999] -translate-x-[5px] -translate-y-[5px] will-change-transform"
    >
      <motion.div
        animate={{ scale, rotate }}
        transition={{ type: "spring", stiffness: 420, damping: 24 }}
        className="relative flex items-start gap-2"
      >
        <Image
          src={
            mode === "link"
              ? "/assets/branding/pointer-hand.png"
              : "/assets/branding/paper-cursor.png"
          }
          alt=""
          width={30}
          height={36}
          priority
          className="h-auto w-[28px] object-contain drop-shadow-[0_4px_10px_rgba(32,32,32,0.22)]"
        />

        {mode === "project" && (
          <span className="mt-2 whitespace-nowrap rounded-full border border-[var(--border-strong)] bg-[var(--text-charcoal)] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.09em] text-[var(--bg-paper)] shadow-[var(--shadow-paper)]">
            VIEW PROJECT
          </span>
        )}
      </motion.div>
    </motion.div>
  );
}
