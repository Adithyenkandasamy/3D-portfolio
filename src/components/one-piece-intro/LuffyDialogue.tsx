"use client";

import Image from "next/image";

export interface LuffyDialogueProps {
  hasLuffyAsset: boolean;
}

const DIALOGUE_WORDS = [
  "I'm",
  "gonna",
  "be",
  "King",
  "of",
  "the",
  "Pirates!",
];

/**
 * Scene 02: Iconic Luffy dialogue + character slot inside a dedicated
 * clip-path mask container synchronized with the Going Merry crossing.
 */
export function LuffyDialogue({ hasLuffyAsset }: LuffyDialogueProps) {
  return (
    <div
      data-dialogue-mask
      style={{ opacity: 0, visibility: "hidden", clipPath: "inset(0% 0% 0% 0%)" }}
      className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center px-4 sm:px-8"
    >
      <div
        data-dialogue-container
        className="flex w-full max-w-5xl flex-col items-center justify-center gap-6 md:flex-row md:gap-10"
      >
        {/* Luffy Artwork Slot */}
        <div data-luffy-slot className="shrink-0">
          {hasLuffyAsset ? (
            <div className="relative h-48 w-40 sm:h-64 sm:w-52 md:h-80 md:w-64">
              <Image
                src="/assets/one-piece/luffy.png"
                alt="Monkey D. Luffy"
                fill
                priority
                sizes="(max-width: 640px) 160px, 256px"
                className="object-contain drop-shadow-[0_16px_30px_rgba(0,0,0,0.45)]"
              />
            </div>
          ) : (
            <div className="flex h-44 w-36 flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-[#FFFDF8]/75 bg-[#202020]/75 p-4 text-center text-[#FFFDF8] shadow-xl sm:h-60 sm:w-48">
              <span className="rounded-full bg-[#ED665B] px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.14em] text-[#FFFDF8]">
                Luffy Slot
              </span>
              <p className="font-display text-sm font-bold sm:text-base">
                Monkey D. Luffy
              </p>
              <p className="text-[10px] leading-snug text-[#FFFDF8]/75">
                Add{" "}
                <code className="rounded bg-white/10 px-1 py-0.5">
                  luffy.png
                </code>
              </p>
            </div>
          )}
        </div>

        {/* Manga-Inspired Speech Bubble */}
        <div
          data-speech-bubble
          className="relative max-w-xl rounded-[28px] border-[3px] border-[#202020] bg-[#FFFDF8] px-6 py-5 shadow-[8px_8px_0_#202020] sm:px-9 sm:py-7"
        >
          {/* Speech tail pointing toward Luffy */}
          <span
            aria-hidden="true"
            className="absolute -top-3.5 left-1/2 h-6 w-6 -translate-x-1/2 rotate-45 border-l-[3px] border-t-[3px] border-[#202020] bg-[#FFFDF8] md:-left-3.5 md:top-1/2 md:-translate-y-1/2 md:translate-x-0 md:border-b-[3px] md:border-l-[3px] md:border-t-0"
          />

          <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#4B69F0]">
            Monkey D. Luffy
          </p>

          <blockquote className="font-display text-2xl font-extrabold leading-[1.12] tracking-tight text-[#202020] sm:text-4xl md:text-5xl">
            <span className="sr-only">
              &ldquo;I&apos;m gonna be King of the Pirates!&rdquo;
            </span>
            <span aria-hidden="true" className="flex flex-wrap gap-x-2.5 gap-y-1">
              {DIALOGUE_WORDS.map((word, idx) => (
                <span
                  key={`${word}-${idx}`}
                  data-dialogue-word
                  className={`inline-block ${
                    word === "King" || word === "Pirates!"
                      ? "text-[#ED665B]"
                      : ""
                  }`}
                >
                  {idx === 0 ? `“${word}` : idx === DIALOGUE_WORDS.length - 1 ? `${word}”` : word}
                </span>
              ))}
            </span>
          </blockquote>
        </div>
      </div>
    </div>
  );
}
