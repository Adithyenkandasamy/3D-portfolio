"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import type { ProjectScreenshot } from "@/data/projects";
import type { StickerId } from "@/types/assets";
import { Sticker } from "@/components/stickers/Sticker";
import { EASE_EDITORIAL } from "@/lib/motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export interface ProjectGalleryProps {
  projectName: string;
  screenshots: ProjectScreenshot[];
  fallbackStickerId: StickerId;
  defaultDevice?: "browser" | "mobile" | "terminal";
}

function MockupFrame({
  item,
  projectName,
  fallbackStickerId,
  defaultDevice,
  large = false,
}: {
  item: ProjectScreenshot;
  projectName: string;
  fallbackStickerId: StickerId;
  defaultDevice: "browser" | "mobile" | "terminal";
  large?: boolean;
}) {
  const device = item.device ?? defaultDevice;

  if (item.src) {
    return (
      <div className={`relative w-full overflow-hidden rounded-[var(--radius-sm)] bg-[var(--bg-cream-muted)] ${large ? "aspect-[16/10]" : "aspect-[16/10]"}`}>
        <Image
          src={item.src}
          alt={item.alt}
          fill
          sizes={large ? "90vw" : "(max-width: 1024px) 100vw, 560px"}
          className="object-cover"
        />
      </div>
    );
  }

  // Honest device mockup placeholder when real screenshots are not yet supplied
  const isTerminal = device === "terminal";
  const isMobile = device === "mobile";

  return (
    <div
      className={`relative flex w-full flex-col overflow-hidden rounded-[var(--radius-md)] border border-[var(--border-strong)] shadow-[var(--shadow-paper)] ${
        isTerminal
          ? "bg-[#202020] text-[#FFFDF8]"
          : "bg-[var(--bg-paper)] text-[var(--text-charcoal)]"
      } ${large ? "min-h-[380px] sm:min-h-[460px]" : "aspect-[16/10]"}`}
    >
      {/* Mockup Top Chrome */}
      <div
        className={`flex items-center justify-between border-b px-4 py-2.5 text-[11px] ${
          isTerminal
            ? "border-white/10 bg-white/5 text-white/60"
            : "border-[var(--border-hairline)] bg-[var(--bg-cream)] text-[var(--text-secondary)]"
        }`}
      >
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent-coral)]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent-yellow)]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent-sage)]" />
        </div>
        <span className="truncate font-mono text-[10px] uppercase tracking-[0.08em]">
          {isMobile ? "Mobile Preview Slot" : isTerminal ? "Terminal Preview Slot" : "Browser Preview Slot"}
        </span>
      </div>

      {/* Mockup Interior */}
      <div className="flex flex-1 flex-col items-center justify-center gap-3 p-6 text-center">
        <Sticker id={fallbackStickerId} width={large ? 92 : 68} rotation={-4} decorative interactive={false} />
        <div className="space-y-1">
          <p className="font-display text-sm font-bold tracking-tight sm:text-base">
            {projectName}
          </p>
          <p
            className={`mx-auto max-w-xs text-xs leading-relaxed ${
              isTerminal ? "text-white/70" : "text-[var(--text-secondary)]"
            }`}
          >
            {item.caption}
          </p>
        </div>
      </div>
    </div>
  );
}

export function ProjectGallery({
  projectName,
  screenshots,
  fallbackStickerId,
  defaultDevice = "browser",
}: ProjectGalleryProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const reducedMotion = useReducedMotion();

  const items: ProjectScreenshot[] =
    screenshots.length > 0
      ? screenshots
      : [
          {
            alt: `${projectName} visual preview placeholder`,
            caption: "Awaiting verified project screenshot",
            device: defaultDevice,
          },
        ];

  const activeItem = items[activeIdx] ?? items[0];

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowRight") setActiveIdx((i) => (i + 1) % items.length);
      if (e.key === "ArrowLeft") setActiveIdx((i) => (i - 1 + items.length) % items.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxOpen, items.length]);

  return (
    <div className="space-y-3">
      <div className="relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIdx}
            initial={reducedMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
          >
            <MockupFrame
              item={activeItem}
              projectName={projectName}
              fallbackStickerId={fallbackStickerId}
              defaultDevice={defaultDevice}
            />
          </motion.div>
        </AnimatePresence>

        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label={`Open larger preview of ${projectName}`}
          className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-paper)]/95 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--text-charcoal)] shadow-sm transition-colors hover:bg-[var(--accent-yellow)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
        >
          <Expand className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Expand</span>
        </button>
      </div>

      {/* Screenshot Switcher */}
      {items.length > 1 && (
        <div className="flex items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Project screenshots">
            {items.map((item, idx) => (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={idx === activeIdx}
                onClick={() => setActiveIdx(idx)}
                className={`rounded-full border px-3 py-1 text-[11px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)] ${
                  idx === activeIdx
                    ? "border-[var(--text-charcoal)] bg-[var(--text-charcoal)] text-[var(--bg-paper)]"
                    : "border-[var(--border-hairline)] bg-[var(--bg-paper)] text-[var(--text-secondary)] hover:text-[var(--text-charcoal)]"
                }`}
              >
                View 0{idx + 1}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setActiveIdx((i) => (i - 1 + items.length) % items.length)}
              aria-label="Previous screenshot"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-paper)] text-[var(--text-charcoal)] hover:border-[var(--border-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setActiveIdx((i) => (i + 1) % items.length)}
              aria-label="Next screenshot"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-paper)] text-[var(--text-charcoal)] hover:border-[var(--border-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${projectName} preview`}
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reducedMotion ? undefined : { opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-[#202020]/75 p-4 backdrop-blur-[2px] sm:p-8"
            onClick={() => setLightboxOpen(false)}
          >
            <motion.div
              initial={reducedMotion ? false : { scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={reducedMotion ? undefined : { scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
              className="relative w-full max-w-3xl rounded-[var(--radius-lg)] border border-[var(--border-strong)] bg-[var(--bg-cream)] p-4 shadow-[var(--shadow-lifted)] sm:p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-3 flex items-center justify-between gap-4">
                <div>
                  <h4 className="font-display text-lg font-bold text-[var(--text-charcoal)]">
                    {projectName}
                  </h4>
                  <p className="text-xs text-[var(--text-secondary)]">{activeItem.caption}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Close preview"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-paper)] text-[var(--text-charcoal)] hover:bg-[var(--accent-yellow)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <MockupFrame
                item={activeItem}
                projectName={projectName}
                fallbackStickerId={fallbackStickerId}
                defaultDevice={defaultDevice}
                large
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
