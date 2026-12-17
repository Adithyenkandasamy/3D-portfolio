"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export interface VinylRecordProps {
  coverImage?: string;
  size?: number;
  isPlaying: boolean;
}

export function VinylRecord({
  coverImage,
  size = 56,
  isPlaying,
}: VinylRecordProps) {
  const reducedMotion = useReducedMotion();
  const [imgError, setImgError] = useState(false);

  return (
    <motion.div
      aria-hidden="true"
      animate={
        isPlaying && !reducedMotion
          ? { rotate: 360 }
          : { rotate: 0 }
      }
      transition={
        isPlaying && !reducedMotion
          ? { duration: 4, repeat: Infinity, ease: "linear" }
          : { duration: 0.3 }
      }
      style={{ width: size, height: size }}
      className="relative shrink-0 rounded-full border border-[#202020] bg-[#1D1D1F] shadow-[0_4px_10px_rgba(32,32,32,0.25)]"
    >
      {/* Realistic Vinyl Grooves */}
      <div
        className="absolute inset-[3px] rounded-full border border-white/10"
        style={{
          backgroundImage:
            "repeating-radial-gradient(circle, rgba(255,255,255,0.06) 0px, rgba(255,255,255,0.06) 1px, transparent 1px, transparent 3px)",
        }}
      />

      {/* Subtle Specular Sheen */}
      <div
        className="pointer-events-none absolute inset-0 rounded-full opacity-30"
        style={{
          background:
            "conic-gradient(from 45deg, transparent 0deg, rgba(255,255,255,0.35) 35deg, transparent 70deg, transparent 180deg, rgba(255,255,255,0.25) 215deg, transparent 250deg)",
        }}
      />

      {/* Central Album Label */}
      <div className="absolute left-1/2 top-1/2 h-[44%] w-[44%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border border-[#FFFDF8]/80 bg-[var(--accent-coral)]">
        {coverImage && !imgError ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={coverImage}
            alt=""
            onError={() => setImgError(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[var(--accent-cobalt)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--bg-paper)]" />
          </div>
        )}
        {/* Spindle Center Hole */}
        <span className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#202020]" />
      </div>
    </motion.div>
  );
}
