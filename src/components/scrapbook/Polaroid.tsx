"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { EDITORIAL_REVEAL, SPRING_PLAYFUL } from "@/lib/motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { Sticker } from "@/components/stickers/Sticker";

export interface PolaroidProps {
  src?: string;
  alt: string;
  caption?: string;
  rotation?: number;
  withTape?: boolean;
  animationDelay?: number;
  aspect?: "square" | "portrait";
  priority?: boolean;
  className?: string;
}

export function Polaroid({
  src,
  alt,
  caption,
  rotation = -2,
  withTape = true,
  animationDelay = 0,
  aspect = "portrait",
  priority = false,
  className = "",
}: PolaroidProps) {
  const reducedMotion = useReducedMotion();
  const aspectClass = aspect === "square" ? "aspect-square" : "aspect-[4/5]";

  return (
    <motion.figure
      className={`relative inline-block w-full max-w-[300px] rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-paper)] p-3 pb-8 shadow-[var(--shadow-sticker)] ${className}`}
      style={{ rotate: rotation }}
      variants={reducedMotion ? undefined : EDITORIAL_REVEAL}
      initial={reducedMotion ? false : "hidden"}
      animate={priority && !reducedMotion ? "visible" : undefined}
      whileInView={!priority && !reducedMotion ? "visible" : undefined}
      viewport={priority ? undefined : { once: true, amount: 0.2 }}
      custom={animationDelay}
      whileHover={
        reducedMotion
          ? undefined
          : {
              rotate: 0,
              y: -4,
              boxShadow: "var(--shadow-lifted)",
              transition: SPRING_PLAYFUL,
            }
      }
    >
      {withTape && (
        <div className="pointer-events-none absolute -top-5 left-1/2 z-10 -translate-x-1/2">
          <Sticker
            id="adhesive-tape"
            width={104}
            rotation={2}
            decorative
            interactive={false}
          />
        </div>
      )}

      <div
        className={`relative w-full overflow-hidden rounded-[3px] bg-[var(--bg-cream-muted)] ${aspectClass}`}
      >
        {src ? (
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            loading={priority ? "eager" : "lazy"}
            sizes="(max-width: 768px) 80vw, 300px"
            className="object-cover"
          />
        ) : (
          <div
            className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center text-xs text-[var(--text-secondary)]"
            role="img"
            aria-label={alt}
          >
            <span className="rounded-full border border-dashed border-[var(--border-strong)] px-3 py-1 font-medium">
              Owner Photo Slot
            </span>
            <span className="max-w-[180px] leading-relaxed">{alt}</span>
          </div>
        )}
      </div>

      {caption && (
        <figcaption className="font-handwritten mt-3 text-center text-lg leading-tight text-[var(--text-charcoal)]">
          {caption}
        </figcaption>
      )}
    </motion.figure>
  );
}
