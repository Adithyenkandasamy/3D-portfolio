"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import Image from "next/image";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const DESKTOP_MEDIA = "(min-width: 768px)";

function subscribeDesktop(cb: () => void) {
  const mq = window.matchMedia(DESKTOP_MEDIA);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

function getDesktopSnapshot() {
  return window.matchMedia(DESKTOP_MEDIA).matches;
}

function getDesktopServerSnapshot() {
  return false;
}

export interface CinematicVideoProps {
  src: string;
  poster: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

export function CinematicVideo({
  src,
  poster,
  alt,
  className = "",
  priority = false,
}: CinematicVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reducedMotion = useReducedMotion();
  const isDesktopOrTablet = useSyncExternalStore(
    subscribeDesktop,
    getDesktopSnapshot,
    getDesktopServerSnapshot
  );

  const shouldRenderVideo = isDesktopOrTablet && !reducedMotion;

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !shouldRenderVideo) return;

    let isInView = false;

    const syncPlayback = () => {
      if (isInView && !document.hidden) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          isInView = entry.isIntersecting;
        }
        syncPlayback();
      },
      { threshold: 0.1 }
    );

    observer.observe(video);
    document.addEventListener("visibilitychange", syncPlayback);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncPlayback);
      video.pause();
    };
  }, [shouldRenderVideo]);

  if (!shouldRenderVideo) {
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

  return (
    <video
      ref={videoRef}
      src={src}
      poster={poster}
      muted
      playsInline
      loop
      preload="none"
      aria-label={alt}
      className={`object-cover ${className}`}
    />
  );
}
