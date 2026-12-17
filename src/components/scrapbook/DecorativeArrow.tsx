"use client";

import { Sticker } from "@/components/stickers/Sticker";

export interface DecorativeArrowProps {
  variant?: "straight" | "curved";
  width?: number;
  rotation?: number;
  flipX?: boolean;
  animationDelay?: number;
  className?: string;
}

export function DecorativeArrow({
  variant = "straight",
  width = 88,
  rotation = 0,
  flipX = false,
  animationDelay = 0,
  className = "",
}: DecorativeArrowProps) {
  return (
    <Sticker
      id={variant === "curved" ? "curved-arrow" : "hand-drawn-arrow"}
      width={width}
      rotation={rotation}
      animationDelay={animationDelay}
      decorative
      interactive={false}
      className={`${flipX ? "-scale-x-100" : ""} ${className}`}
    />
  );
}
