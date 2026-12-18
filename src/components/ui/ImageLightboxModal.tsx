"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SPRING_PLAYFUL } from "@/lib/motion";

export interface LightboxImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface ImageLightboxModalProps {
  image: LightboxImage | null;
  onClose: () => void;
}

/**
 * Accessible scrapbook-framed lightbox modal for viewing certificates and team photos.
 */
export function ImageLightboxModal({
  image,
  onClose,
}: ImageLightboxModalProps) {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!image) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [image, onClose]);

  return (
    <AnimatePresence>
      {image && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={image.alt}
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reducedMotion ? undefined : { opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[150] flex items-center justify-center bg-[#141417]/80 p-4 backdrop-blur-sm sm:p-8"
        >
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, scale: 0.96, y: 8 }}
            transition={reducedMotion ? { duration: 0 } : SPRING_PLAYFUL}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl rounded-[var(--radius-md)] border-4 border-[var(--bg-paper)] bg-[var(--bg-paper)] p-3 shadow-2xl sm:p-4"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close image preview"
              className="absolute -right-3 -top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full border-2 border-[var(--bg-paper)] bg-[var(--text-charcoal)] text-[var(--bg-paper)] shadow-lg transition-colors hover:bg-[var(--accent-coral)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-cobalt)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="max-h-[78svh] overflow-hidden rounded-[var(--radius-sm)] bg-[var(--bg-cream)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={image.src}
                alt={image.alt}
                className="mx-auto max-h-[78svh] w-auto object-contain"
              />
            </div>

            {image.caption && (
              <p className="font-handwritten pt-2.5 text-center text-lg text-[var(--text-charcoal)] sm:text-xl">
                {image.caption}
              </p>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
