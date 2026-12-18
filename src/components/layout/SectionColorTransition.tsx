"use client";

import { useEffect } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const MOOD_COLORS: Record<string, string> = {
  hero: "#F5F0E8",
  about: "#F7ECF0",
  journey: "#F7F1DF",
  projects: "#ECEFFA",
  skills: "#EDF2EB",
  playground: "#F9EDE6",
  cinema: "#F3EDE2",
  contact: "#F5F0E8",
};

export function SectionColorTransition() {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--page-bg", MOOD_COLORS.hero);

    if (reducedMotion) return;

    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("[data-section-mood]")
    );
    if (sections.length === 0) return;

    let currentMood = "hero";
    const ratios = new Map<HTMLElement, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const target = entry.target as HTMLElement;
          if (entry.isIntersecting) {
            ratios.set(target, entry.intersectionRatio);
          } else {
            ratios.delete(target);
          }
        }

        let bestEl: HTMLElement | null = null;
        let bestRatio = -1;
        for (const [el, ratio] of ratios) {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestEl = el;
          }
        }

        const nextMood = bestEl?.dataset.sectionMood;
        if (nextMood && nextMood !== currentMood && MOOD_COLORS[nextMood]) {
          currentMood = nextMood;
          root.style.setProperty("--page-bg", MOOD_COLORS[nextMood]);
        }
      },
      {
        rootMargin: "-25% 0px -35% 0px",
        threshold: [0.1, 0.35, 0.6],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => {
      observer.disconnect();
      root.style.removeProperty("--page-bg");
    };
  }, [reducedMotion]);

  return null;
}
