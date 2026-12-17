"use client";

import { motion } from "framer-motion";
import {
  Minimize2,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useMusicPlayer } from "@/components/music/MusicPlaybackController";
import { VinylRecord } from "@/components/music/VinylRecord";
import { Sticker } from "@/components/stickers/Sticker";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SPRING_PLAYFUL } from "@/lib/motion";

export function StickerMusicPlayer() {
  const {
    currentTrack,
    isPlaying,
    isMinimized,
    currentTime,
    duration,
    volume,
    audioError,
    togglePlay,
    nextTrack,
    prevTrack,
    setMinimized,
    setVolume,
  } = useMusicPlayer();
  const reducedMotion = useReducedMotion();

  if (isMinimized) {
    return (
      <div className="inline-flex items-center gap-2 rounded-full border border-dashed border-[var(--border-strong)] bg-[var(--bg-paper)]/70 px-3.5 py-2 text-xs text-[var(--text-secondary)]">
        <span className="h-2 w-2 rounded-full bg-[var(--accent-sage)]" />
        <span>Music sticker minimized to corner</span>
      </div>
    );
  }

  const progress = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <motion.aside
      layoutId="vinyl-music-sticker"
      aria-label="Collectible music sticker player"
      transition={reducedMotion ? { duration: 0 } : SPRING_PLAYFUL}
      className="relative inline-flex w-full max-w-[400px] -rotate-1 flex-col gap-3 rounded-[var(--radius-md)] border-2 border-[var(--bg-paper)] bg-[var(--bg-paper)] p-4 shadow-[var(--shadow-sticker)] sm:p-5"
    >
      {/* Decorative adhesive tape on top */}
      <div className="pointer-events-none absolute -top-4 left-1/2 -translate-x-1/2">
        <Sticker id="adhesive-tape" width={88} rotation={2} decorative interactive={false} />
      </div>

      <div className="flex items-center gap-4 pt-1">
        <VinylRecord
          coverImage={currentTrack.coverImage}
          size={72}
          isPlaying={isPlaying}
        />

        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-bold uppercase tracking-[0.09em] text-[var(--accent-cobalt)]">
              {isPlaying ? "Now Playing" : "On Rotation"}
            </span>

            {/* Tiny Animated Equalizer Bars */}
            <div className="flex h-3 items-end gap-0.5" aria-hidden="true">
              {[0.5, 1, 0.7].map((h, idx) => (
                <motion.span
                  key={idx}
                  className="w-0.5 rounded-full bg-[var(--text-charcoal)]"
                  animate={
                    isPlaying && !reducedMotion
                      ? { height: ["4px", `${Math.round(h * 12)}px`, "4px"] }
                      : { height: "4px" }
                  }
                  transition={
                    isPlaying && !reducedMotion
                      ? {
                          duration: 0.65,
                          repeat: Infinity,
                          delay: idx * 0.14,
                          ease: "easeInOut",
                        }
                      : undefined
                  }
                />
              ))}
            </div>
          </div>

          <p className="font-display truncate text-base font-bold text-[var(--text-charcoal)]">
            {currentTrack.title}
          </p>
          <p className="truncate text-xs text-[var(--text-secondary)]">
            {currentTrack.artist}
          </p>
        </div>
      </div>

      {/* Compact Progress Bar */}
      <div className="h-1 w-full overflow-hidden rounded-full bg-[var(--bg-cream-muted)]">
        <div
          className="h-full bg-[var(--accent-cobalt)] transition-[width] duration-200"
          style={{ width: `${progress}%` }}
        />
      </div>

      {audioError && (
        <p className="text-[10px] leading-tight text-[var(--accent-coral)]">
          Audio file not found — add MP3s to{" "}
          <code>public/assets/music/</code>
        </p>
      )}

      {/* Compact Controls */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={prevTrack}
            aria-label="Previous track"
            className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[var(--text-charcoal)] transition-colors hover:bg-[var(--bg-cream)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
          >
            <SkipBack className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? "Pause music" : "Play music"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--text-charcoal)] text-[var(--bg-paper)] transition-colors hover:bg-[var(--accent-cobalt)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
          >
            {isPlaying ? (
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Play className="ml-0.5 h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={nextTrack}
            aria-label="Next track"
            className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[var(--text-charcoal)] transition-colors hover:bg-[var(--bg-cream)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
          >
            <SkipForward className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setVolume(volume > 0 ? 0 : 0.75)}
            aria-label={volume > 0 ? "Mute audio" : "Unmute audio"}
            className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-cream)] hover:text-[var(--text-charcoal)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
          >
            {volume > 0 ? (
              <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMinimized(true)}
            aria-label="Minimize music sticker to corner"
            title="Minimize to floating sticker"
            className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[var(--text-secondary)] transition-colors hover:bg-[var(--accent-yellow)] hover:text-[var(--text-charcoal)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
          >
            <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </motion.aside>
  );
}
