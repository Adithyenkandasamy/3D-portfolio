"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BrandMark } from "@/components/ui/BrandMark";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { EASE_EDITORIAL } from "@/lib/motion";

const SESSION_KEY = "adithyen_intro_seen";

export function InitialLoader() {
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;
    try {
      if (sessionStorage.getItem(SESSION_KEY)) return;
    } catch {
      return;
    }

    const showTimer = window.setTimeout(() => {
      setVisible(true);
      try {
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        // ignore storage errors
      }
    }, 0);
    const hideTimer = window.setTimeout(() => setVisible(false), 520);

    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(hideTimer);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.3, ease: EASE_EDITORIAL } }}
          className="pointer-events-none fixed inset-0 z-[100] flex items-center justify-center bg-[var(--bg-cream)]"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
          >
            <BrandMark size="lg" variant="dark" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
