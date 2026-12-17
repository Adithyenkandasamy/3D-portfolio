"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play, SkipBack, SkipForward, X } from "lucide-react";
import { useMusicPlayer } from "@/components/music/MusicPlaybackController";
import { VinylRecord } from "@/components/music/VinylRecord";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SPRING_PLAYFUL } from "@/lib/motion";

export function FloatingMusicSticker() {
  const {
    currentTrack,
    isPlaying,
    isMinimized,
    togglePlay,
    nextTrack,
    prevTrack,
    setMinimized,
  } = useMusicPlayer();
  const reducedMotion = useReducedMotion();
  const [scrolledPastAbout, setScrolledPastAbout] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [coverErr, setCoverErr] = useState(false);

  // Auto-attach to the side when user scrolls away from #about
  useEffect(() => {
    const aboutEl = document.getElementById("about");
    if (!aboutEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        // Show side-attached bar when #about is not in view
        setScrolledPastAbout(!entry.isIntersecting);
      },
      { threshold: 0.08 }
    );

    observer.observe(aboutEl);
    return () => observer.disconnect();
  }, []);

  const shouldShowAttached = isMinimized || scrolledPastAbout;
  if (!shouldShowAttached) return null;

  return (
    <div
      style={{ bottom: "max(1.25rem, env(safe-area-inset-bottom))" }}
      className="fixed right-0 z-40 flex items-end"
    >
      <AnimatePresence mode="wait">
        {drawerOpen ? (
          <motion.aside
            key="side-expanded"
            aria-label="Side-attached music player with album artwork"
            initial={reducedMotion ? false : { x: 40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={reducedMotion ? undefined : { x: 40, opacity: 0 }}
            transition={SPRING_PLAYFUL}
            className="mr-3 flex w-[270px] flex-col gap-3 rounded-[var(--radius-md)] border-2 border-[var(--bg-paper)] bg-[var(--bg-paper)] p-3.5 shadow-[var(--shadow-lifted)] sm:mr-5"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-3">
                {/* Visible Album Cover Image */}
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-cream)] shadow-sm">
                  {currentTrack.coverImage && !coverErr ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={currentTrack.coverImage}
                      alt={`${currentTrack.title} album cover`}
                      onError={() => setCoverErr(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center">
                      <VinylRecord size={42} isPlaying={isPlaying} />
                    </div>
                  )}
                </div>

                <div className="min-w-0">
                  <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.08em] text-[var(--accent-cobalt)]">
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isPlaying ? "bg-[var(--accent-sage)]" : "bg-[var(--accent-orange)]"
                      }`}
                    />
                    {isPlaying ? "Playing" : "Paused"}
                  </span>
                  <p className="font-display truncate text-sm font-bold text-[var(--text-charcoal)]">
                    {currentTrack.title}
                  </p>
                  <p className="truncate text-[11px] text-[var(--text-secondary)]">
                    {currentTrack.artist}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  if (isMinimized) setMinimized(false);
                }}
                aria-label="Collapse side music bar"
                className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[var(--text-secondary)] hover:bg-[var(--bg-cream)] hover:text-[var(--text-charcoal)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex items-center justify-between border-t border-[var(--border-hairline)] pt-2.5">
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => {
                    setCoverErr(false);
                    prevTrack();
                  }}
                  aria-label="Previous track"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[var(--text-charcoal)] hover:bg-[var(--bg-cream)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
                >
                  <SkipBack className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? "Pause music" : "Play music"}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--text-charcoal)] text-[var(--bg-paper)] hover:bg-[var(--accent-cobalt)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
                >
                  {isPlaying ? (
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Play className="ml-0.5 h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCoverErr(false);
                    nextTrack();
                  }}
                  aria-label="Next track"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[var(--text-charcoal)] hover:bg-[var(--bg-cream)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
                >
                  <SkipForward className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Tuck music bar to edge"
                className="inline-flex items-center gap-1 rounded-full bg-[var(--bg-cream)] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.07em] text-[var(--text-secondary)] hover:text-[var(--text-charcoal)]"
              >
                <span>Hide</span>
                <ChevronRight className="h-3 w-3" aria-hidden="true" />
              </button>
            </div>
          </motion.aside>
        ) : (
          <motion.button
            key="side-tab"
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label={`Open side music player: ${currentTrack.title} (${
              isPlaying ? "playing" : "paused"
            })`}
            initial={reducedMotion ? false : { x: 24, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={reducedMotion ? undefined : { x: 24, opacity: 0 }}
            transition={SPRING_PLAYFUL}
            whileHover={reducedMotion ? undefined : { x: -4 }}
            className="flex items-center gap-2 rounded-l-full border-2 border-r-0 border-[var(--bg-paper)] bg-[var(--bg-paper)] py-2 pl-2.5 pr-3 shadow-[var(--shadow-lifted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
          >
            <ChevronLeft className="h-3.5 w-3.5 text-[var(--text-secondary)]" aria-hidden="true" />
            <VinylRecord
              coverImage={currentTrack.coverImage}
              size={40}
              isPlaying={isPlaying}
            />
            <div className="hidden flex-col items-start text-left sm:flex">
              <span className="flex items-center gap-1 text-[9px] font-bold uppercase tracking-[0.08em] text-[var(--text-secondary)]">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    isPlaying ? "bg-[var(--accent-sage)]" : "bg-[var(--accent-orange)]"
                  }`}
                />
                {isPlaying ? "Playing" : "Music"}
              </span>
              <span className="font-display max-w-[96px] truncate text-xs font-bold text-[var(--text-charcoal)]">
                {currentTrack.title}
              </span>
            </div>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
