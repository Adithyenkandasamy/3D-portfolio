"use client";

import Image from "next/image";

export interface IntroLogoProps {
  hasLogoAsset: boolean;
}

/**
 * Scene 01: Central One Piece logo entrance with impact ring.
 * Renders `/assets/one-piece/logo.png` when supplied, or an explicit
 * placeholder frame so authentic artwork is never faked.
 */
export function IntroLogo({ hasLogoAsset }: IntroLogoProps) {
  return (
    <div
      data-scene-logo
      style={{ opacity: 0, visibility: "hidden" }}
      className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center px-6"
    >
      <div className="relative flex items-center justify-center">
        {/* Impact shockwave ring on settle */}
        <div
          data-logo-impact
          aria-hidden="true"
          className="absolute h-44 w-44 rounded-full border-2 border-[#FFFDF8]/80 opacity-0 sm:h-64 sm:w-64"
        />

        {hasLogoAsset ? (
          <div className="relative h-36 w-[280px] sm:h-48 sm:w-[420px] md:w-[520px]">
            <Image
              src="/assets/one-piece/logo.png"
              alt="One Piece Logo"
              fill
              priority
              sizes="(max-width: 640px) 280px, 520px"
              className="object-contain drop-shadow-[0_14px_28px_rgba(0,0,0,0.45)]"
            />
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2 rounded-2xl border-2 border-dashed border-[#FFFDF8]/80 bg-[#202020]/75 px-7 py-6 text-center text-[#FFFDF8] shadow-2xl backdrop-blur-sm sm:px-10 sm:py-8">
            <span className="rounded-full bg-[#F5DB79] px-3 py-0.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#202020]">
              Authentic Asset Slot
            </span>
            <p className="font-display text-xl font-bold tracking-wide sm:text-3xl">
              ONE PIECE LOGO
            </p>
            <p className="max-w-xs text-[11px] text-[#FFFDF8]/75 sm:text-xs">
              Place official transparent artwork at{" "}
              <code className="rounded bg-white/10 px-1.5 py-0.5">
                public/assets/one-piece/logo.png
              </code>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
