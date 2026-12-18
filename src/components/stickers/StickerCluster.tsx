"use client";

import { Sticker, type StickerProps } from "./Sticker";

export interface StickerClusterItem extends Omit<StickerProps, "animationDelay"> {
  key?: string;
}

export interface StickerClusterProps {
  items: StickerClusterItem[];
  staggerDelay?: number;
  className?: string;
}

export function StickerCluster({
  items,
  staggerDelay = 0.06,
  className = "",
}: StickerClusterProps) {
  return (
    <div className={`flex flex-wrap items-center gap-3 sm:gap-4 ${className}`}>
      {items.map((item, index) => {
        const { key, id, ...rest } = item;
        return (
          <Sticker
            key={key ?? id ?? index}
            id={id}
            animationDelay={index * staggerDelay}
            {...rest}
          />
        );
      })}
    </div>
  );
}
