"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { BaseTextRevealProps } from "./SplitText";

gsap.registerPlugin(ScrollTrigger);

export interface ScrollTextRevealProps extends BaseTextRevealProps {
  children: React.ReactNode;
  scrubParallax?: boolean;
}

export function ScrollTextReveal({
  children,
  delay = 0,
  duration = 0.7,
  stagger = 0.08,
  direction = "up",
  once = true,
  scrubParallax = false,
  className = "",
}: ScrollTextRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = containerRef.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      const targets = el.querySelectorAll("[data-scroll-item]");
      const animTargets = targets.length > 0 ? targets : el;

      const yFrom = direction === "up" ? 28 : direction === "down" ? -28 : 0;
      const xFrom = direction === "left" ? 28 : direction === "right" ? -28 : 0;

      gsap.from(animTargets, {
        y: yFrom,
        x: xFrom,
        opacity: 0,
        duration,
        delay,
        stagger,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 86%",
          toggleActions: once ? "play none none none" : "play reverse play reverse",
        },
      });

      if (scrubParallax) {
        gsap.to(el, {
          y: -16,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, el);

    return () => ctx.revert();
  }, [delay, duration, stagger, direction, once, scrubParallax, reducedMotion]);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
