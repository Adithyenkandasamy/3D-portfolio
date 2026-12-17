"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { getAsset } from "@/lib/assets";
import { SPRING_PLAYFUL, STICKER_ENTRANCE } from "@/lib/motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { StickerId } from "@/types/assets";

export interface StickerProps {
  id?: StickerId;
  src?: string;
  width?: number;
  height?: number;
  rotation?: number;
  animationDelay?: number;
  alt?: string;
  decorative?: boolean;
  interactive?: boolean;
  priority?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export function Sticker({
  id,
  src,
  width,
  height,
  rotation = 0,
  animationDelay = 0,
  alt,
  decorative = false,
  interactive = true,
  priority = false,
  className = "",
  style,
}: StickerProps) {
  const reducedMotion = useReducedMotion();
  const asset = id ? getAsset(id) : undefined;

  const resolvedSrc = src ?? asset?.src;
  if (!resolvedSrc) {
    throw new Error("Sticker requires either a valid `id` or `src` prop.");
  }

  const resolvedWidth = width ?? asset?.width ?? 140;
  const aspect = asset ? asset.height / asset.width : 1;
  const resolvedHeight = height ?? Math.round(resolvedWidth * aspect);

  const isDecorative = decorative || (alt !== undefined && alt === "") || (!alt && asset?.defaultAlt === "");
  const resolvedAlt = isDecorative ? "" : (alt ?? asset?.defaultAlt ?? "");

  return (
    <motion.div
      className={`inline-block select-none will-change-transform ${className}`}
      style={{ rotate: rotation, ...style }}
      variants={reducedMotion ? undefined : STICKER_ENTRANCE}
      initial={reducedMotion ? false : "hidden"}
      whileInView={reducedMotion ? undefined : "visible"}
      viewport={{ once: true, amount: 0.2 }}
      custom={animationDelay}
      whileHover={
        interactive && !reducedMotion
          ? {
              scale: 1.06,
              rotate: rotation + (rotation >= 0 ? 3 : -3),
              y: -4,
              transition: SPRING_PLAYFUL,
            }
          : undefined
      }
      whileTap={
        interactive && !reducedMotion
          ? { scale: 0.97, transition: { duration: 0.1 } }
          : undefined
      }
      aria-hidden={isDecorative ? true : undefined}
    >
      <Image
        src={resolvedSrc}
        alt={resolvedAlt}
        width={resolvedWidth}
        height={resolvedHeight}
        sizes={`(max-width: 640px) ${Math.min(resolvedWidth, 96)}px, ${resolvedWidth}px`}
        priority={priority}
        loading={priority ? "eager" : "lazy"}
        draggable={false}
        className="h-auto w-full object-contain drop-shadow-[0_8px_18px_rgba(32,32,32,0.12)]"
      />
    </motion.div>
  );
}
