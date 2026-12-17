"use client";

import { useCallback, useState } from "react";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { TESTIMONIALS, TESTIMONIALS_HEADER } from "@/data/testimonials";
import { TestimonialCard } from "@/components/about/TestimonialCard";
import { WordReveal } from "@/components/typography/WordReveal";
import { SPRING_PLAYFUL } from "@/lib/motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const SWIPE_THRESHOLD = 45;

export function Testimonials() {
  const reducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);

  const total = TESTIMONIALS.length;

  const goTo = useCallback(
    (nextIndex: number) => {
      const normalized = ((nextIndex % total) + total) % total;
      setDirection(nextIndex >= activeIndex ? 1 : -1);
      setActiveIndex(normalized);
    },
    [activeIndex, total]
  );

  const handlePrev = useCallback(() => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const handleNext = useCallback(() => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      handlePrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      handleNext();
    }
  };

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -SWIPE_THRESHOLD) {
      handleNext();
    } else if (info.offset.x > SWIPE_THRESHOLD) {
      handlePrev();
    }
  };

  const currentTestimonial = TESTIMONIALS[activeIndex];
  const nextTestimonial = TESTIMONIALS[(activeIndex + 1) % total];

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Testimonials"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="space-y-6 rounded-[var(--radius-lg)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-cobalt)]"
    >
      {/* Header + Controls */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          <WordReveal
            as="h3"
            text={TESTIMONIALS_HEADER.title}
            stagger={0.04}
            className="font-display text-2xl font-bold tracking-tight text-[var(--text-charcoal)] sm:text-3xl lg:text-4xl"
          />
          <p className="max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {TESTIMONIALS_HEADER.subtitle}
          </p>
        </div>

        {/* Prev / Next Buttons & Counter */}
        <div className="flex items-center gap-2.5">
          <span className="mr-1 text-xs font-bold uppercase tracking-[0.08em] text-[var(--text-secondary)]">
            {activeIndex + 1} / {total}
          </span>
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous testimonial"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-paper)] text-[var(--text-charcoal)] shadow-[var(--shadow-paper)] transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-cobalt)]"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next testimonial"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-paper)] text-[var(--text-charcoal)] shadow-[var(--shadow-paper)] transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-cobalt)]"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Draggable Carousel Viewport */}
      <div className="overflow-hidden py-2">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentTestimonial.id}
            custom={direction}
            drag={reducedMotion ? false : "x"}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.18}
            onDragEnd={handleDragEnd}
            initial={
              reducedMotion
                ? false
                : { opacity: 0, x: direction * 36 }
            }
            animate={{ opacity: 1, x: 0 }}
            exit={
              reducedMotion
                ? undefined
                : { opacity: 0, x: direction * -36 }
            }
            transition={reducedMotion ? { duration: 0 } : SPRING_PLAYFUL}
            className="grid cursor-grab gap-6 active:cursor-grabbing lg:grid-cols-12"
          >
            <div className="lg:col-span-7">
              <TestimonialCard testimonial={currentTestimonial} isActive />
            </div>

            {nextTestimonial && (
              <div
                className="hidden cursor-pointer lg:col-span-5 lg:block"
                onClick={handleNext}
                aria-hidden="true"
              >
                <TestimonialCard
                  testimonial={nextTestimonial}
                  isActive={false}
                />
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Slide Dots */}
      <div
        className="flex items-center justify-center gap-2 pt-1"
        role="tablist"
        aria-label="Choose a testimonial"
      >
        {TESTIMONIALS.map((item, idx) => {
          const isCurrent = idx === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              aria-label={`Testimonial ${idx + 1}: ${item.relationship}`}
              onClick={() => goTo(idx)}
              className={`h-2.5 rounded-full transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-cobalt)] ${
                isCurrent
                  ? "w-7 bg-[var(--text-charcoal)]"
                  : "w-2.5 bg-[var(--border-strong)] hover:bg-[var(--text-secondary)]"
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}
