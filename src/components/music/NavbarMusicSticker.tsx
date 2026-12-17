"use client";

import { Pause, Play, SkipForward } from "lucide-react";
import { useMusicPlayer } from "@/components/music/MusicPlaybackController";
import { VinylRecord } from "@/components/music/VinylRecord";

/**
 * Compact vinyl-sticker music player embedded directly in the Navbar
 * so it stays accessible while scrolling without overlapping the bottom-right
 * Thor Back-to-Top button or hero scroll indicator.
 */
export function NavbarMusicSticker() {
  const { currentTrack, isPlaying, togglePlay, nextTrack } = useMusicPlayer();

  return (
    <div
      role="region"
      aria-label={`Music player: ${currentTrack.title} by ${currentTrack.artist}`}
      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-paper)] py-0.5 pl-1 pr-1.5 shadow-[var(--shadow-paper)] transition-colors hover:border-[var(--border-strong)]"
    >
      <button
        type="button"
        onClick={togglePlay}
        aria-label={isPlaying ? `Pause ${currentTrack.title}` : `Play ${currentTrack.title}`}
        className="group relative inline-flex items-center gap-1.5 rounded-full pr-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
      >
        <span className="relative flex items-center justify-center">
          <VinylRecord size={22} isPlaying={isPlaying} />
          <span
            aria-hidden="true"
            className="absolute inset-0 flex items-center justify-center rounded-full bg-[var(--text-charcoal)]/60 text-[var(--bg-paper)] opacity-0 transition-opacity group-hover:opacity-100"
          >
            {isPlaying ? (
              <Pause className="h-2.5 w-2.5 fill-current" />
            ) : (
              <Play className="h-2.5 w-2.5 translate-x-[0.5px] fill-current" />
            )}
          </span>
        </span>

        <span className="hidden items-center gap-1.5 sm:inline-flex">
          <span
            aria-hidden="true"
            className={`h-1.5 w-1.5 shrink-0 rounded-full ${
              isPlaying ? "bg-[var(--accent-sage)]" : "bg-[var(--accent-orange)]"
            }`}
          />
          <span className="font-display max-w-[6.25rem] truncate text-[11px] font-semibold text-[var(--text-charcoal)]">
            {currentTrack.title}
          </span>
        </span>
      </button>

      <button
        type="button"
        onClick={togglePlay}
        aria-label={isPlaying ? "Pause music" : "Play music"}
        className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[var(--text-charcoal)] text-[var(--bg-paper)] transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)] sm:hidden"
      >
        {isPlaying ? (
          <Pause className="h-2.5 w-2.5 fill-current" aria-hidden="true" />
        ) : (
          <Play className="h-2.5 w-2.5 translate-x-[0.5px] fill-current" aria-hidden="true" />
        )}
      </button>

      <button
        type="button"
        onClick={nextTrack}
        aria-label="Next track"
        title="Next track"
        className="inline-flex h-5 w-5 items-center justify-center rounded-full text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-cream)] hover:text-[var(--text-charcoal)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
      >
        <SkipForward className="h-3 w-3" aria-hidden="true" />
      </button>
    </div>
  );
}
