"use client";

import { useCallback, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { OnePieceIntro } from "@/components/one-piece-intro/OnePieceIntro";
import { EASE_EDITORIAL } from "@/lib/motion";

export function InitialLoader() {
  const pathname = usePathname();
  const [dismissed, setDismissed] = useState(false);

  const isHomePage = pathname === "/";
  const visible = isHomePage && !dismissed;

  const handleFinish = useCallback(() => {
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
