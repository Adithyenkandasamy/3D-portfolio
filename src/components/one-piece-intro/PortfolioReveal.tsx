"use client";

import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export interface PortfolioRevealProps {
  mode?: "standalone" | "overlay";
}

/**
 * Scene 04: Cinematic paper-wipe reveal introducing ADITHYEN'S PLAYGROUND.
 */
export function PortfolioReveal({ mode = "standalone" }: PortfolioRevealProps) {
  return (
    <div
      data-portfolio-reveal
      style={{ clipPath: "inset(0% 0% 0% 100%)" }}
      className="absolute inset-0 z-40 flex flex-col items-center justify-center bg-[#F5F0E8] px-6 text-center text-[#202020]"
    >
      <div className="max-w-3xl space-y-6">
        <span
          data-reveal-item
          className="inline-flex items-center gap-2 rounded-full border border-[#202020]/15 bg-[#FFFDF8] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#4B69F0] shadow-sm"
        >
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          {mode === "overlay" ? "ADITHYEN® — 2026" : "Prototype Sequence Complete"}
        </span>

        <h2
          data-reveal-item
          className="font-display text-3xl font-extrabold leading-[1.04] tracking-tight text-[#202020] sm:text-5xl md:text-6xl"
        >
          WELCOME TO ADITHYEN&apos;S PLAYGROUND.
        </h2>

        {mode === "standalone" ? (
          <>
            <p
              data-reveal-item
              className="mx-auto max-w-xl text-sm leading-relaxed text-[#5E5A54] sm:text-base"
            >
              Standalone One Piece intro prototype ready for review. Use the controls
              below to replay the full sequence or jump to individual scenes.
            </p>

            <div data-reveal-item className="pt-2">
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-full bg-[#202020] px-6 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-[#FFFDF8] transition-colors hover:bg-[#4B69F0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4B69F0]"
              >
                <span>Return to Portfolio</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </>
        ) : (
          <p
            data-reveal-item
            className="mx-auto max-w-md text-xs font-semibold uppercase tracking-[0.14em] text-[#5E5A54]"
          >
            Entering Digital Playground...
          </p>
        )}
      </div>
    </div>
  );
}
