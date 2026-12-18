"use client";

import { useCallback, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { OnePieceIntro } from "@/components/one-piece-intro/OnePieceIntro";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { EASE_EDITORIAL } from "@/lib/motion";

const SESSION_KEY = "adithyen_onepiece_intro_seen";

export function InitialLoader() {
  const pathname = usePathname();
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);

  const isHomePage = pathname === "/";

  const handleFinish = useCallback(() => {
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // ignore storage errors
    }
    setVisible(false);
  }, []);

  useEffect(() => {
    if (!isHomePage || reducedMotion) return;
    try {
      if (sessionStorage.getItem(SESSION_KEY)) return;
    } catch {
      return;
    }

    const showTimer = window.setTimeout(() => {
      setVisible(true);
    }, 0);

    return () => {
      window.clearTimeout(showTimer);
    };
  }, [isHomePage, reducedMotion]);

  if (!isHomePage || reducedMotion) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-label="Opening intro animation"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.55, ease: EASE_EDITORIAL },
          }}
          className="fixed inset-0 z-[120]"
        >
          <OnePieceIntro
            mode="overlay"
            hasLogoAsset
            hasLuffyAsset
            hasShipAsset
            onCompleteOverlay={handleFinish}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
