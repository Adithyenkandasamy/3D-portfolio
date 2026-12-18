"use client";

import { useCallback, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { OnePieceIntro } from "@/components/one-piece-intro/OnePieceIntro";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { EASE_EDITORIAL } from "@/lib/motion";

const SESSION_KEY = "adithyen_onepiece_intro_seen";

function subscribeNoop(): () => void {
  return () => {};
}

function getIntroSeenSnapshot(): boolean {
  try {
    return sessionStorage.getItem(SESSION_KEY) === "1";
  } catch {
    return false;
  }
}

function getIntroSeenServerSnapshot(): boolean {
  return false;
}

export function InitialLoader() {
  const pathname = usePathname();
  const reducedMotion = useReducedMotion();
  const [dismissed, setDismissed] = useState(false);
  const seenInSession = useSyncExternalStore(
    subscribeNoop,
    getIntroSeenSnapshot,
    getIntroSeenServerSnapshot
  );

  const isHomePage = pathname === "/";
  const visible = isHomePage && !reducedMotion && !seenInSession && !dismissed;

  const handleFinish = useCallback(() => {
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // ignore storage errors
    }
    setDismissed(true);
  }, []);

  if (!isHomePage) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-label="Opening intro animation"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.45, ease: EASE_EDITORIAL },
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
