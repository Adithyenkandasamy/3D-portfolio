"use client";

import Image from "next/image";

export interface GoingMerryProps {
  hasShipAsset: boolean;
}

/**
 * Layered Going Merry ship assembly:
 * - Water shadow beneath hull
 * - Foreground ship artwork (authentic PNG when supplied, or clearly labeled slot)
 * - Bow & stern anime water splash layers
 * - Animated SVG ocean wake & sea-spray particles
 */
export function GoingMerry({ hasShipAsset }: GoingMerryProps) {
  return (
    <div
      data-ship-bob
      className="relative flex w-[300px] flex-col items-center sm:w-[440px] md:w-[560px] lg:w-[660px]"
    >
      {/* Trailing ocean wake SVG behind the ship */}
      <svg
        data-ship-wake
        viewBox="0 0 420 90"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 bottom-4 z-0 h-16 w-64 opacity-85 sm:-left-40 sm:h-24 sm:w-96"
      >
        <path
          d="M410 52 C330 40, 260 64, 180 50 C110 38, 55 58, 8 48"
          stroke="#FFFDF8"
          strokeWidth="5"
          strokeLinecap="round"
          strokeOpacity="0.85"
        />
        <path
          d="M390 66 C300 58, 220 76, 130 64 C70 56, 30 68, 4 62"
          stroke="#9BE7FF"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeOpacity="0.7"
        />
      </svg>

      {/* Water shadow under the hull */}
      <div
        aria-hidden="true"
        className="absolute bottom-3 z-10 h-8 w-[82%] rounded-full bg-[#092138]/55 blur-md sm:h-10"
      />

      {/* Foreground Ship Layer */}
      <div className="relative z-20 flex w-full items-center justify-center">
        {hasShipAsset ? (
          <div className="relative h-56 w-full sm:h-80 md:h-96 lg:h-[430px]">
            <Image
              src="/assets/one-piece/going-merry.png"
              alt="Going Merry sailing across the ocean"
              fill
              priority
              sizes="(max-width: 640px) 300px, (max-width: 1024px) 560px, 660px"
              className="object-contain drop-shadow-[0_18px_32px_rgba(0,0,0,0.45)]"
            />
          </div>
        ) : (
          <div className="relative flex h-52 w-full flex-col items-center justify-center gap-2 rounded-3xl border-2 border-dashed border-[#FFFDF8]/85 bg-[#1B2B44]/85 px-6 py-6 text-center text-[#FFFDF8] shadow-2xl sm:h-72 md:h-80">
            {/* Clean stylized ship silhouette backdrop */}
            <svg
              viewBox="0 0 240 120"
              fill="none"
              aria-hidden="true"
              className="h-24 w-48 opacity-45 sm:h-32 sm:w-64"
            >
              <path
                d="M28 84 L208 84 L188 108 L46 108 Z"
                fill="#FFFDF8"
              />
              <path
                d="M116 14 L116 84 M116 20 L172 48 L116 70 Z"
                stroke="#FFFDF8"
                strokeWidth="5"
                fill="#F5DB79"
                fillOpacity="0.4"
              />
              <circle cx="204" cy="76" r="10" fill="#FFFDF8" />
            </svg>
            <span className="rounded-full bg-[#4B69F0] px-3 py-0.5 text-[10px] font-bold uppercase tracking-[0.15em] text-[#FFFDF8]">
              Going Merry Slot
            </span>
            <p className="text-xs text-[#FFFDF8]/85 sm:text-sm">
              Place official transparent ship at{" "}
              <code className="rounded bg-white/10 px-1.5 py-0.5">
                public/assets/one-piece/going-merry.png
              </code>
            </p>
          </div>
        )}
      </div>

      {/* Foreground Bow & Stern Water Splashes */}
      <div
        data-ship-splash
        aria-hidden="true"
        className="pointer-events-none relative z-30 -mt-10 h-20 w-[108%] sm:-mt-14 sm:h-28"
      >
        <Image
          src="/assets/one-piece/water-splash.png"
          alt=""
          fill
          priority
          sizes="(max-width: 640px) 340px, 720px"
          className="object-contain object-bottom"
        />
      </div>
    </div>
  );
}
