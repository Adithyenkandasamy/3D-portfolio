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

    const observer = new IntersectionObserver(
      (entries) => {
        // Pick the visible section with highest intersectionRatio
        let best: IntersectionObserverEntry | null = null;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            if (!best || entry.intersectionRatio > best.intersectionRatio) {
              best = entry;
            }
          }
        }
        if (best) {
          const mood = (best.target as HTMLElement).dataset.sectionMood;
          if (mood && MOOD_COLORS[mood]) {
            root.style.setProperty("--page-bg", MOOD_COLORS[mood]);
          }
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
