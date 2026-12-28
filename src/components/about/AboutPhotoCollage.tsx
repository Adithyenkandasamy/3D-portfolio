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
    <div className="relative mx-auto flex w-full max-w-[400px] flex-col px-3 py-2 sm:px-5 lg:max-w-none lg:px-5 lg:py-4">
      {/* Subtle torn-paper texture backing on desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-2 top-6 hidden opacity-85 md:block"
      >
        <Sticker
          id="torn-cream-paper"
          width={220}
          rotation={-5}
          decorative
          interactive={false}
        />
      </div>

      {/* Primary Polaroid Portrait */}
      <div className="relative z-10 w-full max-w-[12.5rem] self-start sm:max-w-[13.5rem] lg:max-w-[13rem] xl:max-w-[14rem]">
        <Polaroid
          src={primaryPhotoSrc}
          alt="Adithyen sitting on a boat at the beach"
          caption="always exploring"
          rotation={-2.5}
          withTape
          aspect="square"
        />

        {/* Floating coffee cup sticker */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -left-4 bottom-6 z-20 hidden sm:block"
          animate={reducedMotion ? undefined : { y: [0, -5, 0] }}
          transition={
            reducedMotion
              ? undefined
              : { duration: 5.5, repeat: Infinity, ease: "easeInOut" }
          }
        >
          <Sticker id="coffee-cup" width={68} rotation={-10} decorative />
        </motion.div>
      </div>

      {/* Secondary Tilted Polaroid */}
      <div className="relative z-20 mt-3 w-full max-w-[12.5rem] self-end sm:-mt-8 sm:max-w-[13.5rem] lg:-mt-12 lg:max-w-[13rem] xl:max-w-[14rem]">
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
          className="pointer-events-none absolute -right-3 -top-4 z-30 hidden sm:block"
        >
          <Sticker id="paper-clip" width={50} rotation={18} decorative />
        </div>

        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-4 -right-4 z-30 hidden sm:block"
          animate={reducedMotion ? undefined : { y: [0, -4, 0] }}
          transition={
            reducedMotion
              ? undefined
              : { duration: 4.8, repeat: Infinity, ease: "easeInOut" }
          }
        >
          <Sticker id="blue-sparkle" width={42} rotation={-12} decorative />
        </motion.div>
      </div>

      {/* Optional Tertiary Lifestyle Polaroid */}
      {tertiaryPhotoSrc && (
        <div className="relative z-30 mt-3 w-full max-w-[12.5rem] self-start sm:-mt-8 sm:max-w-[13.5rem] lg:-mt-12 lg:max-w-[13rem] xl:max-w-[14rem]">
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
