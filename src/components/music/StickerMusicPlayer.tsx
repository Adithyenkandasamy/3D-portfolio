"use client";

import { motion } from "framer-motion";
import {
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

export interface StickerMusicPlayerProps {
  className?: string;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

export function StickerMusicPlayer({ className = "" }: StickerMusicPlayerProps) {
  const {
    currentTrack,
    isPlaying,
    currentTime,
    duration,
    volume,
    audioError,
    togglePlay,
    nextTrack,
    prevTrack,
    setVolume,
  } = useMusicPlayer();
  const reducedMotion = useReducedMotion();

  const progress =
    duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;
  const remaining = duration > 0 ? Math.max(0, duration - currentTime) : 0;

  return (
    <motion.aside
      layoutId="vinyl-music-sticker"
      aria-label="Collectible music sticker player"
      transition={reducedMotion ? { duration: 0 } : SPRING_PLAYFUL}
      className={`relative inline-flex w-full max-w-[300px] -rotate-1 flex-col justify-between gap-2.5 rounded-[12px] border-2 border-[var(--bg-paper)] bg-[var(--bg-paper)] p-3.5 shadow-[var(--shadow-sticker)] ${className}`}
    >
      {/* Decorative adhesive tape on top */}
      <div className="pointer-events-none absolute -top-3 left-1/2 -translate-x-1/2">
        <Sticker
          id="adhesive-tape"
          width={68}
          rotation={2}
          decorative
          interactive={false}
        />
      </div>

      {/* Compact Vinyl + Title Header (no song cover image) */}
      <div className="flex items-center gap-3 pt-1">
        <VinylRecord
          coverImage={currentTrack.coverImage}
          size={44}
          isPlaying={isPlaying}
        />

        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-1.5">
            <span className="text-[9px] font-bold uppercase tracking-[0.1em] text-[var(--accent-cobalt)]">
              {isPlaying ? "Now Playing" : "On Rotation"}
            </span>
            <div className="flex h-3 items-end gap-0.5" aria-hidden="true">
              {[0.5, 1, 0.7].map((h, idx) => (
                <motion.span
                  key={idx}
                  className="w-0.5 rounded-full bg-[var(--accent-cobalt)]"
                  animate={
                    isPlaying && !reducedMotion
                      ? { height: ["3px", `${Math.round(h * 10)}px`, "3px"] }
                      : { height: "3px" }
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

          <p className="font-display truncate text-xs font-bold text-[var(--text-charcoal)] sm:text-sm">
            {currentTrack.title}
          </p>
          <p className="truncate text-[11px] text-[var(--text-secondary)]">
            {currentTrack.artist}
          </p>
        </div>
      </div>

      {/* Progress Bar + Timestamps */}
      <div className="space-y-1">
        <div className="h-1 w-full overflow-hidden rounded-full bg-[var(--bg-cream-muted)]">
          <div
            className="h-full rounded-full bg-[var(--text-charcoal)] transition-[width] duration-200"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex items-center justify-between text-[9px] font-medium tabular-nums text-[var(--text-secondary)]">
          <span>{formatTime(currentTime)}</span>
          <span>{duration > 0 ? `-${formatTime(remaining)}` : "0:00"}</span>
        </div>
      </div>

      {audioError && (
        <p className="text-[9px] leading-tight text-[var(--accent-coral)]">
          Audio file not found — add MP3s to{" "}
          <code>public/assets/music/</code>
        </p>
      )}

      {/* Compact Transport + Mute */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={prevTrack}
            aria-label="Previous track"
            className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[var(--text-charcoal)] transition-colors hover:bg-[var(--bg-cream)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
          >
            <SkipBack className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? "Pause music" : "Play music"}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--text-charcoal)] text-[var(--bg-paper)] transition-colors hover:bg-[var(--accent-cobalt)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
          >
            {isPlaying ? (
              <Pause className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            ) : (
              <Play className="ml-0.5 h-3.5 w-3.5 fill-current" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={nextTrack}
            aria-label="Next track"
            className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[var(--text-charcoal)] transition-colors hover:bg-[var(--bg-cream)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
          >
            <SkipForward className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setVolume(volume > 0 ? 0 : 0.75)}
          aria-label={volume > 0 ? "Mute audio" : "Unmute audio"}
          className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-cream)] hover:text-[var(--text-charcoal)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
        >
          {volume > 0 ? (
            <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
          )}
        </button>
      </div>
    </motion.aside>
  );
}
