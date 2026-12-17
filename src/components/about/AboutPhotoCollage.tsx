"use client";

import { motion } from "framer-motion";
import { Polaroid } from "@/components/scrapbook/Polaroid";
import { Sticker } from "@/components/stickers/Sticker";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export interface AboutPhotoCollageProps {
  /** Real portrait path from public/assets/photography/portraits/ or public/assets/myimages/ */
  primaryPhotoSrc?: string;
  /** Real casual/workspace photo */
  secondaryPhotoSrc?: string;
  /** Optional third lifestyle photo */
  tertiaryPhotoSrc?: string;
}

/**
 * Editorial photo collage for the About section.
 * Drop real owner photographs into:
 * - public/assets/photography/portraits/ (primary Polaroid)
 * - public/assets/photography/workspace/ or lifestyle/ (secondary tilted Polaroid)
 */
export function AboutPhotoCollage({
  primaryPhotoSrc,
  secondaryPhotoSrc,
  tertiaryPhotoSrc,
}: AboutPhotoCollageProps) {
  const reducedMotion = useReducedMotion();

  return (
    <div className="relative mx-auto flex w-full max-w-[480px] flex-col items-center gap-6 py-4 lg:max-w-none lg:py-8">
      {/* Subtle torn-paper texture backing on desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-4 top-8 hidden opacity-85 md:block"
      >
        <Sticker
          id="torn-cream-paper"
          width={240}
          rotation={-5}
          decorative
          interactive={false}
        />
      </div>

      {/* Primary Large Polaroid Portrait */}
      <div className="relative z-10 w-full max-w-[290px] sm:max-w-[310px] lg:-ml-10">
        <Polaroid
          src={primaryPhotoSrc}
          alt="Casual portrait of Adithyen — add owner photo in public/assets/photography/portraits/"
          caption="building & exploring"
          rotation={-2.5}
          withTape
          aspect="portrait"
        />

        {/* Floating coffee cup sticker */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -left-8 bottom-8 z-20 hidden sm:block"
          animate={reducedMotion ? undefined : { y: [0, -5, 0] }}
          transition={
            reducedMotion
              ? undefined
              : { duration: 5.5, repeat: Infinity, ease: "easeInOut" }
          }
        >
          <Sticker id="coffee-cup" width={76} rotation={-10} decorative />
        </motion.div>
      </div>

      {/* Secondary Smaller Tilted Polaroid */}
      <div className="relative z-20 w-full max-w-[230px] sm:max-w-[250px] lg:-mt-20 lg:ml-36">
        <Polaroid
          src={secondaryPhotoSrc}
          alt="Workspace or laptop photo — add owner photo in public/assets/photography/workspace/"
          caption="behind the scenes"
          rotation={4.5}
          withTape
          animationDelay={0.14}
          aspect="square"
        />

        {/* Paper clip & blue sparkle accents */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-5 -top-4 z-30 hidden sm:block"
        >
          <Sticker id="paper-clip" width={54} rotation={18} decorative />
        </div>

        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-5 -right-6 z-30 hidden sm:block"
          animate={reducedMotion ? undefined : { y: [0, -4, 0] }}
          transition={
            reducedMotion
              ? undefined
              : { duration: 4.8, repeat: Infinity, ease: "easeInOut" }
          }
        >
          <Sticker id="blue-sparkle" width={46} rotation={-12} decorative />
        </motion.div>
      </div>

      {/* Optional Tertiary Lifestyle Polaroid */}
      {tertiaryPhotoSrc && (
        <div className="relative z-10 w-full max-w-[205px] sm:max-w-[220px] lg:-mt-16 lg:-ml-28">
          <Polaroid
            src={tertiaryPhotoSrc}
            alt="Adithyen lifestyle photograph"
            caption="discipline & focus"
            rotation={-4}
            withTape
            animationDelay={0.22}
            aspect="square"
          />
        </div>
      )}
    </div>
  );
}
