"use client";

import { useRef } from "react";
import { motion, useMotionValue } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { EditorialButton } from "@/components/ui/EditorialButton";
import { Polaroid } from "@/components/scrapbook/Polaroid";
import { DecorativeArrow } from "@/components/scrapbook/DecorativeArrow";
import { HeroSticker } from "@/components/hero/HeroSticker";
import { HeroAnnotation } from "@/components/hero/HeroAnnotations";
import { InteractiveName } from "@/components/hero/InteractiveName";
import { InteractiveSticker } from "@/components/stickers/InteractiveSticker";
import { CinematicVideo } from "@/components/media/CinematicVideo";
import { LineReveal } from "@/components/typography/LineReveal";
import { TextReveal } from "@/components/typography/TextReveal";
import { WordReveal } from "@/components/typography/WordReveal";
import { EDITORIAL_REVEAL } from "@/lib/motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export interface HeroSectionProps {
  portraitSrc?: string;
}

export function HeroSection({ portraitSrc }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reducedMotion || e.pointerType !== "mouse" || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <section
      id="home"
      data-section-mood="hero"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-label="Hero introduction"
      className="relative flex min-h-[calc(100svh-3.5rem)] flex-col justify-between overflow-x-clip pb-5 pt-2 sm:min-h-[calc(100svh-4rem)] sm:pb-8 sm:pt-4"
    >
      <div className="my-auto w-full px-4 sm:px-8 lg:px-12 xl:px-16">
        {/* Full-width 50 / 50 editorial magazine grid */}
        <div className="grid items-center gap-8 pt-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-10 lg:pt-3 xl:gap-14">
          {/* LEFT COLUMN (48%): Layers 1, 2, 5 & Actions */}
          <div className="relative z-10 flex flex-col gap-4 sm:gap-5">
            {/* Layer 4 & 5: Top greeting badge + handwritten annotation */}
            <div className="flex flex-wrap items-center gap-3">
              <HeroSticker
                id="hello-badge"
                width={88}
                rotation={-5}
                animationDelay={0.05}
                pointerX={pointerX}
                pointerY={pointerY}
                parallaxStrength={6}
                decorative={false}
                priority
              />
              <HeroAnnotation
                text="building things that matter"
                withArrow
                arrowRotation={12}
                className="flex"
              />
            </div>

            {/* Layer 1: Oversized Editorial Typography */}
            <div className="relative">
              <h1 className="font-display text-[clamp(1.95rem,4.3vw,4.7rem)] font-bold leading-[0.98] tracking-[-0.03em] text-[var(--text-charcoal)]">
                <TextReveal
                  trigger="mount"
                  delay={0.05}
                  duration={0.55}
                  className="text-[0.52em] font-semibold tracking-[-0.02em] text-[var(--text-secondary)]"
                >
                  HELLO,
                </TextReveal>
                <span className="mt-1 inline-flex flex-wrap items-center sm:flex-nowrap sm:whitespace-nowrap">
                  <WordReveal
                    text="I'M"
                    trigger="mount"
                    delay={0.14}
                    duration={0.5}
                    className="mr-[0.22em]"
                  />
                  <InteractiveName />
                </span>
              </h1>

              {/* Subtle desktop star accent near headline */}
              <div className="pointer-events-none absolute -right-4 -top-4 hidden sm:block lg:right-8">
                <HeroSticker
                  id="yellow-star"
                  width={68}
                  rotation={14}
                  floatDuration={5.2}
                  floatY={5}
                  pointerX={pointerX}
                  pointerY={pointerY}
                  parallaxStrength={12}
                  priority
                />
              </div>
            </div>

            {/* Layer 2: Introduction Copy */}
            <div className="max-w-lg space-y-2.5">
              <LineReveal
                as="p"
                trigger="mount"
                delay={0.42}
                duration={0.6}
                lines={[
                  "I BUILD DIGITAL EXPERIENCES, EXPLORE AI",
                  "AND TURN IDEAS INTO REALITY.",
                ]}
                className="font-display text-sm font-semibold uppercase leading-snug tracking-[0.04em] text-[var(--text-charcoal)] sm:text-base"
              />
              <LineReveal
                as="p"
                trigger="mount"
                delay={0.58}
                duration={0.6}
                lines={[
                  "Software developer passionate about building useful products,",
                  "exploring emerging technologies and solving real-world problems.",
                ]}
                className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[0.95rem]"
              />
              <p className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-paper)] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--text-charcoal)] shadow-[var(--shadow-paper)]">
                <span className="h-2 w-2 rounded-full bg-[var(--accent-sage)]" aria-hidden="true" />
                <span>Open to Full-Stack &amp; AI/ML Roles · Python · FastAPI · Next.js</span>
              </p>
            </div>

            {/* Hero Actions + Handwritten Annotation */}
            <motion.div
              variants={reducedMotion ? undefined : EDITORIAL_REVEAL}
              initial={reducedMotion ? false : "hidden"}
              animate="visible"
              custom={0.26}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <EditorialButton href="#projects" variant="primary">
                <span>EXPLORE MY WORK</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </EditorialButton>

              <EditorialButton href="#contact" variant="secondary">
                <span>LET&apos;S CONNECT</span>
              </EditorialButton>

              <HeroAnnotation
                text="ideas → implementation"
                className="hidden sm:inline-flex xl:ml-2"
              />
            </motion.div>

            {/* Mobile-only compact sticker row so stickers stay balanced without overlapping text */}
            <div className="flex items-center gap-3 pt-2 md:hidden" aria-hidden="true">
              <HeroSticker id="python" width={52} rotation={-6} priority />
              <HeroSticker id="react" width={52} rotation={4} priority />
              <HeroSticker id="gemini" width={52} rotation={-3} priority />
              <HeroSticker id="coffee-cup" width={56} rotation={6} priority />
            </div>
          </div>

          {/* RIGHT COLUMN (50%): Layer 3 (Personal Portrait) + Layer 4 (Floating Sticker Collage) */}
          <div className="relative mx-auto flex w-full max-w-[21rem] items-center justify-center py-2 sm:max-w-[31rem] sm:py-6 lg:max-w-[33rem]">
            {/* Symmetric stage: tilted paper backing frame + dead-center Polaroid + edge stickers */}
            <div className="relative flex w-full max-w-[19rem] items-center justify-center p-4 sm:max-w-[24.5rem] sm:p-8 lg:max-w-[26rem] lg:p-10">
              {/* Symmetric tilted paper backing frame + cinematic ambient video */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -rotate-3 overflow-hidden rounded-[var(--radius-md)] border border-[var(--border-hairline)] bg-[var(--bg-paper)] shadow-[var(--shadow-paper)]"
              >
                <CinematicVideo
                  src="/assets/videos/hero-ambient-loop.mp4"
                  poster="/assets/videos/hero-ambient-loop-poster.png"
                  alt="Subtle ambient editorial light behind portrait"
                  className="h-full w-full opacity-75"
                  priority
                />
              </div>

              <div className="relative z-10 flex w-full max-w-[265px] items-center justify-center sm:max-w-[325px]">
                <Polaroid
                  src={portraitSrc}
                  alt="Portrait of Adithyen playing guitar"
                  caption="building & exploring"
                  rotation={2}
                  withTape
                  aspect="portrait"
                  priority
                />
              </div>

              {/* Layer 4: Desktop & Tablet Interactive Stickers along the edges of the backing frame */}
              <div className="absolute -left-6 -top-5 z-20 hidden md:block">
                <InteractiveSticker
                  id="laptop-code"
                  width={84}
                  rotation={-10}
                  animationDelay={0.2}
                  hoverLabel="BUILD MODE"
                  priority
                />
              </div>

              <div className="absolute -left-8 top-1/2 z-20 hidden -translate-y-1/2 md:block">
                <InteractiveSticker
                  id="ringed-planet"
                  width={62}
                  rotation={-14}
                  animationDelay={0.26}
                  hoverLabel="CURIOSITY"
                />
              </div>

              <div className="absolute -right-5 top-2 z-20 hidden md:block">
                <InteractiveSticker
                  id="gemini"
                  width={68}
                  rotation={8}
                  animationDelay={0.28}
                  hoverLabel="AI EXPLORER"
                  priority
                />
              </div>

              <div className="absolute -top-4 right-14 z-20 hidden md:block">
                <InteractiveSticker
                  id="blue-sparkle"
                  width={46}
                  rotation={-12}
                  animationDelay={0.35}
                  hoverLabel="SPARK"
                />
              </div>

              <div className="absolute -right-7 top-1/2 z-20 hidden -translate-y-1/2 md:block">
                <InteractiveSticker
                  id="react"
                  width={66}
                  rotation={10}
                  animationDelay={0.32}
                  hoverLabel="FRONTEND"
                />
              </div>

              <div className="absolute -bottom-5 -left-6 z-20 hidden md:block">
                <InteractiveSticker
                  id="coffee-cup"
                  width={80}
                  rotation={-7}
                  animationDelay={0.24}
                  hoverLabel="FUELLED BY IDEAS"
                  priority
                />
              </div>

              <div className="absolute -bottom-4 -right-5 z-20 hidden md:flex md:items-center md:gap-1">
                <DecorativeArrow
                  variant="straight"
                  width={48}
                  rotation={-155}
                  animationDelay={0.36}
                  className="pointer-events-none"
                />
                <InteractiveSticker
                  id="python"
                  width={66}
                  rotation={6}
                  animationDelay={0.34}
                  hoverLabel="PYTHONIC"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Section 5: Bottom Editorial Information Strip */}
        <div className="mt-6 flex flex-col items-start justify-between gap-2.5 border-t border-b border-[var(--border-hairline)] py-3 text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--text-secondary)] sm:flex-row sm:items-center lg:mt-8">
          <span>SOFTWARE DEVELOPER / CREATIVE BUILDER</span>
          <span className="hidden md:inline text-[var(--text-charcoal)]">
            EXPLORING AI × ENGINEERING × PRODUCT
          </span>
          <a
            href="#projects"
            className="group inline-flex items-center gap-1.5 text-[var(--text-charcoal)] transition-colors hover:text-[var(--accent-cobalt)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
          >
            <span>SCROLL TO EXPLORE</span>
            <motion.span
              aria-hidden="true"
              animate={reducedMotion ? undefined : { y: [0, 3, 0] }}
              transition={
                reducedMotion
                  ? undefined
                  : { duration: 1.8, repeat: Infinity, ease: "easeInOut" }
              }
            >
              <ArrowDown className="h-3.5 w-3.5" />
            </motion.span>
          </a>
        </div>
      </div>
    </section>
  );
}
