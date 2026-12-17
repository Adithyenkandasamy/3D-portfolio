"use client";

import { usePathname, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useMusicPlayer } from "@/components/music/MusicPlaybackController";
import { VinylRecord } from "@/components/music/VinylRecord";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SPRING_PLAYFUL } from "@/lib/motion";

export function FloatingMusicSticker() {
  const { currentTrack, isPlaying, isMinimized, setMinimized } = useMusicPlayer();
  const reducedMotion = useReducedMotion();
  const pathname = usePathname();
  const router = useRouter();

  if (!isMinimized) return null;

  const handleRestore = () => {
    setMinimized(false);
    if (pathname !== "/") {
      router.push("/#about");
    } else {
      const el = document.getElementById("about");
      el?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    }
  };

  return (
    <motion.button
      type="button"
      layoutId="vinyl-music-sticker"
      onClick={handleRestore}
      aria-label={`Restore music sticker: ${currentTrack.title} (${
        isPlaying ? "playing" : "paused"
      })`}
      transition={reducedMotion ? { duration: 0 } : SPRING_PLAYFUL}
      whileHover={reducedMotion ? undefined : { scale: 1.06, rotate: 0 }}
      style={{ bottom: "max(1.25rem, env(safe-area-inset-bottom))" }}
      className="fixed right-4 z-40 inline-flex items-center gap-2.5 rounded-full border-2 border-[var(--bg-paper)] bg-[var(--bg-paper)] py-1.5 pl-1.5 pr-3.5 shadow-[var(--shadow-lifted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)] sm:right-6"
    >
      <VinylRecord
        coverImage={currentTrack.coverImage}
        size={38}
        isPlaying={isPlaying}
      />
      <div className="flex flex-col items-start text-left">
        <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.07em] text-[var(--text-secondary)]">
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              isPlaying ? "bg-[var(--accent-sage)]" : "bg-[var(--accent-orange)]"
            }`}
          />
          {isPlaying ? "Playing" : "Paused"}
        </span>
        <span className="font-display max-w-[110px] truncate text-xs font-bold text-[var(--text-charcoal)]">
          {currentTrack.title}
        </span>
      </div>
    </motion.button>
  );
}
