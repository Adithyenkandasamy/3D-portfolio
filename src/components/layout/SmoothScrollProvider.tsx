"use client";

/**
 * Uses native browser compositor smooth-scrolling (`scroll-behavior: smooth` in globals.css)
 * instead of JS wheel-hijacking / RAF loops for lower CPU usage.
 */
export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
