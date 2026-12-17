"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { MjolnirButton } from "@/components/thor/MjolnirButton";
import { ThorCharacter } from "@/components/thor/ThorCharacter";
import { LightningStrike } from "@/components/thor/LightningStrike";
import { ThunderImpact } from "@/components/thor/ThunderImpact";
import { ElectricalParticles } from "@/components/thor/ElectricalParticles";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function ThorBackToTop() {
  const reducedMotion = useReducedMotion();
  const [scrolledDown, setScrolledDown] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [pose, setPose] = useState<"standing" | "raised">("standing");
  const [charging, setCharging] = useState(false);
  const [lightningActive, setLightningActive] = useState(false);
  const [impacted, setImpacted] = useState(false);
  const [hammerCoords, setHammerCoords] = useState<{ x: number; y: number } | null>(null);

  const characterRef = useRef<HTMLDivElement>(null);
  const hammerTargetRef = useRef<HTMLSpanElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolledDown(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    return () => {
      timelineRef.current?.kill();
    };
  }, []);

  const handleTrigger = useCallback(() => {
    if (reducedMotion) {
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }

    if (isAnimating) return;

    timelineRef.current?.kill();
    setIsAnimating(true);
    setPose("standing");
    setCharging(false);
    setLightningActive(false);
    setImpacted(false);
    setHammerCoords(null);

    // Wait one animation frame so ThorCharacter mounts and characterRef is populated
    requestAnimationFrame(() => {
      const charEl = characterRef.current;
      if (!charEl) {
        window.scrollTo({ top: 0, behavior: "smooth" });
        setIsAnimating(false);
        return;
      }

      const scrollState = { y: window.scrollY };
      const tl = gsap.timeline({
        onComplete: () => {
          setIsAnimating(false);
          setPose("standing");
          setCharging(false);
          setLightningActive(false);
          setImpacted(false);
          setHammerCoords(null);
          timelineRef.current = null;
        },
      });
      timelineRef.current = tl;

      // 1. Thor enters from outside the right edge in normal standing pose
      tl.fromTo(
        charEl,
        { x: 280, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.42, ease: "power3.out" }
      )
        // 2. Brief hold in standing pose
        .to({}, { duration: 0.18 })
        // 3. Raise Mjolnir & build anticipation + electrical glow
        .call(() => {
          setPose("raised");
          setCharging(true);
        })
        .to(charEl, { y: -8, duration: 0.28, ease: "power2.out" })
        // 4. Measure live Mjolnir coordinates & launch diagonal lightning bolt
        .call(() => {
          const rect = hammerTargetRef.current?.getBoundingClientRect();
          if (rect) {
            setHammerCoords({
              x: rect.left + rect.width / 2,
              y: rect.top + rect.height / 2,
            });
          } else {
            setHammerCoords({
              x: window.innerWidth - 140,
              y: window.innerHeight - 210,
            });
          }
          setLightningActive(true);
        })
        // 5. Wait exact lightning travel duration (0.16s) -> IMPACT + SIMULTANEOUS SCROLL!
        .to({}, { duration: 0.16 })
        .call(() => {
          setImpacted(true);
        })
        .to(
          scrollState,
          {
            y: 0,
            duration: 0.9,
            ease: "power3.inOut",
            onUpdate: () => {
              window.scrollTo(0, scrollState.y);
            },
          },
          "<" // Start scrolling at the exact impact moment
        )
        // 6. Settle character & fade electrical effects as page reaches top
        .to(charEl, { y: 0, duration: 0.35, ease: "power2.out" }, "-=0.45")
        .call(() => {
          setImpacted(false);
          setCharging(false);
          setLightningActive(false);
        })
        // 7. Lower Mjolnir back to normal standing pose
        .call(() => {
          setPose("standing");
        })
        .to({}, { duration: 0.2 })
        // 8. Exit smoothly to the right
        .to(charEl, {
          x: 280,
          opacity: 0,
          duration: 0.38,
          ease: "power3.in",
        });
    });
  }, [isAnimating, reducedMotion]);

  return (
    <>
      <MjolnirButton
        visible={scrolledDown && !isAnimating}
        onClick={handleTrigger}
      />

      {isAnimating && !reducedMotion && (
        <>
          <ThorCharacter
            pose={pose}
            charging={charging}
            impacted={impacted}
            characterRef={characterRef}
            hammerTargetRef={hammerTargetRef}
          />
          <LightningStrike active={lightningActive} target={hammerCoords} />
          <ThunderImpact active={impacted} target={hammerCoords} />
          <ElectricalParticles active={impacted} target={hammerCoords} />
        </>
      )}
    </>
  );
}
