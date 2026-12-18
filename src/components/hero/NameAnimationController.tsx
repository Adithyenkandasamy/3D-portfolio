"use client";

import { useCallback, useState } from "react";

export type NameAnimationVariation = "EXPLODE" | "FLIP" | "WAVE" | "ENERGY";

const VARIATION_ORDER: NameAnimationVariation[] = [
  "EXPLODE",
  "FLIP",
  "WAVE",
  "ENERGY",
];

export function useNameAnimationController() {
  const [variationIndex, setVariationIndex] = useState(0);
  const [burstKey, setBurstKey] = useState(0);
  const [hasInteracted, setHasInteracted] = useState(false);

  const activeVariation = VARIATION_ORDER[variationIndex];

  const trigger = useCallback(() => {
    setHasInteracted(true);
    setBurstKey((prev) => prev + 1);
    setVariationIndex((prev) => (prev + 1) % VARIATION_ORDER.length);
  }, []);

  return {
    activeVariation,
    burstKey,
    hasInteracted,
    trigger,
  };
}
