"use client";

import Image from "next/image";

export interface CinematicVideoProps {
  src: string;
  poster: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

/**
 * Lightweight static poster backdrop (replaces continuous MP4 video decoding
 * to keep CPU/GPU usage low and scrolling smooth).
 */
export function CinematicVideo({
  poster,
  alt,
  className = "",
  priority = false,
}: CinematicVideoProps) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image
        src={poster}
        alt={alt}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        loading={priority ? "eager" : "lazy"}
        priority={priority}
        className="object-cover"
      />
    </div>
  );
}
