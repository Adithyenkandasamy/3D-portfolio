"use client";

import { useRef } from "react";
import { motion, useMotionValue } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { EditorialButton } from "@/components/ui/EditorialButton";
import { Polaroid } from "@/components/scrapbook/Polaroid";
import { DecorativeArrow } from "@/components/scrapbook/DecorativeArrow";
import { HeroSticker } from "@/components/hero/HeroSticker";
import { HeroAnnotation } from "@/components/hero/HeroAnnotations";
import { InteractiveSticker } from "@/components/stickers/InteractiveSticker";
import { CinematicVideo } from "@/components/media/CinematicVideo";
import { ParallaxElement } from "@/components/motion/ParallaxElement";
import { CharacterReveal } from "@/components/typography/CharacterReveal";
import { LineReveal } from "@/components/typography/LineReveal";
import { TextReveal } from "@/components/typography/TextReveal";
import { WordReveal } from "@/components/typography/WordReveal";
import { EDITORIAL_REVEAL, SPRING_PLAYFUL } from "@/lib/motion";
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
      className="relative overflow-x-clip pt-8 pb-6 sm:pt-12 lg:pt-16"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-5 sm:px-8 lg:px-12">
        {/* Asymmetric 12-column editorial magazine grid */}
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* LEFT COLUMN: Layers 1, 2, 5 & Actions */}
          <div className="relative z-10 flex flex-col gap-6 lg:col-span-7">
            {/* Layer 4 & 5: Top greeting badge + handwritten annotation */}
            <div className="flex flex-wrap items-center gap-4">
              <HeroSticker
                id="hello-badge"
                width={108}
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
              <h1 className="font-display text-[2.85rem] font-bold leading-[0.94] tracking-[-0.035em] text-[var(--text-charcoal)] sm:text-[4.25rem] md:text-[5rem] xl:text-[6.25rem]">
                <TextReveal
                  trigger="mount"
                  delay={0.05}
                  duration={0.55}
                  className="text-[0.52em] font-semibold tracking-[-0.02em] text-[var(--text-secondary)]"
                >
                  HELLO,
                </TextReveal>
                <span className="mt-1 inline-flex flex-wrap items-start">
                  <WordReveal
                    text="I'M"
                    trigger="mount"
                    delay={0.14}
                    duration={0.5}
                    className="mr-[0.22em]"
                  />
                  <span className="inline-flex items-start transition-[letter-spacing] duration-300 hover:tracking-[-0.02em]">
                    <CharacterReveal
                      text="ADITHYEN"
                      trigger="mount"
                      delay={0.22}
                      stagger={0.032}
                      duration={0.55}
                    />
                    <motion.sup
                      initial={reducedMotion ? false : { opacity: 0, scale: 0.5, y: 6 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      transition={
                        reducedMotion
                          ? { duration: 0 }
                          : { ...SPRING_PLAYFUL, delay: 0.56 }
                      }
                      className="ml-1 mt-2 text-[0.22em] font-bold tracking-normal text-[var(--accent-cobalt)]"
                    >
                      ®
                    </motion.sup>
                    <TextReveal trigger="mount" inline delay={0.5}>
                      .
                    </TextReveal>
                  </span>
                </span>
              </h1>

              {/* Subtle desktop star accent near headline */}
              <div className="pointer-events-none absolute -right-4 -top-4 hidden sm:block lg:right-8">
                <HeroSticker
                  id="yellow-star"
                  width={56}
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
            <div className="max-w-xl space-y-3">
              <LineReveal
                as="p"
                trigger="mount"
                delay={0.42}
                duration={0.6}
                lines={[
                  "I BUILD DIGITAL EXPERIENCES, EXPLORE AI",
                  "AND TURN IDEAS INTO REALITY.",
                ]}
                className="font-display text-base font-semibold uppercase leading-snug tracking-[0.04em] text-[var(--text-charcoal)] sm:text-lg"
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
                className="text-base leading-relaxed text-[var(--text-secondary)] sm:text-[1.0625rem]"
              />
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

          {/* RIGHT COLUMN: Layer 3 (Personal Portrait) + Layer 4 (Floating Sticker Collage) */}
          <div className="relative mx-auto flex w-full max-w-[440px] items-center justify-center py-6 lg:col-span-5 lg:max-w-none lg:py-10">
            {/* Subtle paper backing card + cinematic ambient video behind portrait */}
            <div
              aria-hidden="true"
              className="absolute inset-x-8 inset-y-6 -rotate-3 overflow-hidden rounded-[var(--radius-md)] border border-[var(--border-hairline)] bg-[var(--bg-paper)] shadow-[var(--shadow-paper)] sm:inset-x-10"
            >
              <CinematicVideo
                src="/assets/videos/hero-ambient-loop.mp4"
                poster="/assets/videos/hero-ambient-poster.png"
                alt="Subtle ambient editorial light behind portrait"
                className="h-full w-full opacity-75"
              />
            </div>

            {/* Layer 3: Owner Portrait Slot (Polaroid / Cutout frame) */}
            <div className="relative z-10 w-full max-w-[310px] sm:max-w-[340px]">
              <Polaroid
                src={portraitSrc}
                alt="Portrait of Adithyen — place owner photograph in public/assets/photography/portraits/"
                caption="always exploring"
                rotation={2}
                withTape
                aspect="portrait"
              />
            </div>

            {/* Layer 4: Desktop & Tablet Floating Sticker Collage */}
            {/* Top-left: Interactive Laptop Code */}
            <div className="absolute -left-2 top-2 z-20 hidden md:block lg:-left-6">
              <InteractiveSticker
                id="laptop-code"
                width={92}
                rotation={-10}
                animationDelay={0.2}
                hoverLabel="BUILD MODE"
                priority
              />
            </div>

            {/* Subtle Parallax Ringed Planet */}
            <ParallaxElement
              offset={18}
              className="pointer-events-none absolute -left-8 top-1/2 z-0 hidden xl:block"
            >
              <HeroSticker
                id="ringed-planet"
                width={64}
                rotation={-14}
                pointerX={pointerX}
                pointerY={pointerY}
                parallaxStrength={12}
              />
            </ParallaxElement>

            {/* Top-right: Gemini AI + Blue Sparkle */}
            <div className="pointer-events-none absolute right-0 top-4 z-20 hidden md:block lg:right-2">
              <HeroSticker
                id="gemini"
                width={72}
                rotation={8}
                animationDelay={0.28}
                floatDuration={5.4}
                floatY={7}
                pointerX={pointerX}
                pointerY={pointerY}
                parallaxStrength={16}
                priority
              />
            </div>

            <div className="pointer-events-none absolute right-14 -top-2 z-20 hidden lg:block">
              <HeroSticker
                id="blue-sparkle"
                width={44}
                rotation={-12}
                animationDelay={0.35}
                pointerX={pointerX}
                pointerY={pointerY}
                parallaxStrength={10}
              />
            </div>

            {/* Mid-right: Python & React */}
            <div className="pointer-events-none absolute -right-2 top-1/2 z-20 hidden -translate-y-1/2 md:block lg:-right-4">
              <HeroSticker
                id="react"
                width={68}
                rotation={10}
                animationDelay={0.32}
                floatDuration={6.5}
                floatY={5}
                pointerX={pointerX}
                pointerY={pointerY}
                parallaxStrength={14}
              />
            </div>

            {/* Bottom-left: Interactive Coffee Cup */}
            <div className="absolute bottom-2 left-0 z-20 hidden md:block lg:-left-4">
              <InteractiveSticker
                id="coffee-cup"
                width={84}
                rotation={-7}
                animationDelay={0.24}
                hoverLabel="FUELLED BY IDEAS"
                priority
              />
            </div>

            {/* Bottom-right: Python + Hand-drawn arrow */}
            <div className="pointer-events-none absolute bottom-6 right-2 z-20 hidden md:flex md:items-center md:gap-2">
              <DecorativeArrow
                variant="straight"
                width={58}
                rotation={-155}
                animationDelay={0.36}
              />
              <HeroSticker
                id="python"
                width={66}
                rotation={6}
                animationDelay={0.34}
                pointerX={pointerX}
                pointerY={pointerY}
                parallaxStrength={10}
              />
            </div>
          </div>
        </div>

        {/* Section 5: Bottom Editorial Information Strip */}
        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-b border-[var(--border-hairline)] py-4 text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--text-secondary)] sm:flex-row sm:items-center lg:mt-16">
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
