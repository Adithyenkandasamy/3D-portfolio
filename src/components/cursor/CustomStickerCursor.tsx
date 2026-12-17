"use client";

import { useEffect, useState } from "react";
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

    const resolveElement = (node: EventTarget | null): Element | null => {
      if (!node || !(node instanceof Node)) return null;
      return node instanceof Element ? node : node.parentElement;
    };

    let rafId = 0;
    let lastTarget: EventTarget | null = null;
    let pendingTarget: EventTarget | null = null;
    let isVisible = false;
    let currentMode: CursorMode = "default";

    const updateHitTest = () => {
      rafId = 0;
      const target = pendingTarget;
      if (target === lastTarget) return;
      lastTarget = target;

      const el = resolveElement(target);
      if (!el) return;

      const isClickable = Boolean(
        el.closest("a, button, [role='tab'], [role='button'], input, select, textarea, label")
      );
      const isProject = Boolean(el.closest("[data-cursor='project']"));

      let nextMode: CursorMode = "default";
      if (isClickable) {
        nextMode = isProject ? "project" : "link";
      } else if (isProject) {
        nextMode = "project";
      } else if (el.closest("[data-cursor='sticker']")) {
        nextMode = "sticker";
      }

      if (nextMode !== currentMode) {
        currentMode = nextMode;
        setMode(nextMode);
      }
    };

    const onMove = (e: PointerEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);

      if (!isVisible) {
        isVisible = true;
        setVisible(true);
      }

      if (e.target !== lastTarget) {
        pendingTarget = e.target;
        if (!rafId) {
          rafId = window.requestAnimationFrame(updateHitTest);
        }
      }
    };

    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => {
      if (isVisible) {
        isVisible = false;
        setVisible(false);
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    window.addEventListener("blur", onLeave);
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.clearTimeout(enableTimer);
      if (rafId) window.cancelAnimationFrame(rafId);
      document.documentElement.classList.remove("custom-cursor-active");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("blur", onLeave);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [rawX, rawY, reducedMotion]);

  if (!enabled || reducedMotion || !visible) return null;

  const isHand = mode === "link" || mode === "project";
  const scale = pressed
    ? 0.84
    : isHand
      ? 1.15
      : mode === "sticker"
        ? 1.24
        : 1;

  const rotate = mode === "sticker" ? 12 : isHand ? -4 : 0;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y }}
      className="pointer-events-none fixed left-0 top-0 z-[9999] -translate-x-[6px] -translate-y-[5px] will-change-transform"
    >
      <motion.div
        animate={{ scale, rotate }}
        transition={{ type: "spring", stiffness: 420, damping: 24 }}
        className="relative flex items-start gap-2"
      >
        {/* Preload both cursor stickers so switching is instant */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/branding/paper-cursor.png"
          alt=""
          width={28}
          height={36}
          className={`h-auto w-[28px] object-contain drop-shadow-[0_4px_10px_rgba(32,32,32,0.22)] ${
            isHand ? "hidden" : "block"
          }`}
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/branding/pointer-hand.png"
          alt=""
          width={32}
          height={36}
          className={`h-auto w-[32px] object-contain drop-shadow-[0_4px_10px_rgba(32,32,32,0.22)] ${
            isHand ? "block" : "hidden"
          }`}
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
