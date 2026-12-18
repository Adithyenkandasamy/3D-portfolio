"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { FastForward, Pause, Play, RotateCcw, Volume2, VolumeX } from "lucide-react";
import { IntroLogo } from "@/components/one-piece-intro/IntroLogo";
import { LuffyDialogue } from "@/components/one-piece-intro/LuffyDialogue";
import { ShipTransition } from "@/components/one-piece-intro/ShipTransition";
import { PortfolioReveal } from "@/components/one-piece-intro/PortfolioReveal";
import {
  buildIntroTimeline,
  SCENE_TIMESTAMPS,
  type IntroSceneKey,
} from "@/components/one-piece-intro/intro-timeline";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export interface OnePieceIntroProps {
  hasLogoAsset: boolean;
  hasLuffyAsset: boolean;
  hasShipAsset: boolean;
  mode?: "standalone" | "overlay";
  onCompleteOverlay?: () => void;
}

const SCENE_BUTTONS: { key: IntroSceneKey; label: string }[] = [
  { key: "logo", label: "01 Logo" },
  { key: "dialogue", label: "02 Dialogue" },
  { key: "ship", label: "03 Going Merry" },
  { key: "reveal", label: "04 Reveal" },
];

export function OnePieceIntro({
  hasLogoAsset,
  hasLuffyAsset,
  hasShipAsset,
  mode = "standalone",
  onCompleteOverlay,
}: OnePieceIntroProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const finishTimerRef = useRef<number | null>(null);
  const reducedMotion = useReducedMotion();

  const [activeScene, setActiveScene] = useState<IntroSceneKey>("logo");
  const [isPlaying, setIsPlaying] = useState(true);
  const [muted, setMuted] = useState(false);
  const [audioBlocked, setAudioBlocked] = useState(false);

  const stopVoice = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    audio.currentTime = 0;
  }, []);

  const playVoice = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || muted || reducedMotion) return;
    audio.currentTime = 0;
    audio.play().then(
      () => setAudioBlocked(false),
      () => setAudioBlocked(true)
    );
  }, [muted, reducedMotion]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const tl = buildIntroTimeline({
        root,
        reducedMotion,
        onPhaseChange: (phase) => {
          setActiveScene(phase);
          if (phase === "dialogue") {
            playVoice();
          }
        },
        onComplete: () => {
          setIsPlaying(false);
          if (mode === "overlay" && onCompleteOverlay) {
            finishTimerRef.current = window.setTimeout(() => {
              stopVoice();
              onCompleteOverlay();
            }, 750);
          }
        },
      });

      timelineRef.current = tl;
      tl.play(0);
    }, root);

    return () => {
      if (finishTimerRef.current !== null) {
        window.clearTimeout(finishTimerRef.current);
        finishTimerRef.current = null;
      }
      stopVoice();
      ctx.revert();
      timelineRef.current = null;
    };
  }, [reducedMotion, mode, onCompleteOverlay, playVoice, stopVoice]);

  const handleReplay = () => {
    const tl = timelineRef.current;
    if (!tl) return;
    stopVoice();
    setIsPlaying(true);
    tl.play(0);
  };

  const handleSkip = () => {
    if (finishTimerRef.current !== null) {
      window.clearTimeout(finishTimerRef.current);
      finishTimerRef.current = null;
    }
    stopVoice();
    const tl = timelineRef.current;
    if (tl) {
      tl.progress(1).pause();
    }
    setActiveScene("reveal");
    setIsPlaying(false);
    if (mode === "overlay" && onCompleteOverlay) {
      onCompleteOverlay();
    }
  };

  const handleTogglePlay = () => {
    const tl = timelineRef.current;
    if (!tl) return;
    if (tl.isActive() || isPlaying) {
      tl.pause();
      setIsPlaying(false);
    } else {
      if (tl.progress() >= 0.99) {
        tl.play(0);
      } else {
        tl.play();
      }
      setIsPlaying(true);
    }
  };

  const handleJumpScene = (scene: IntroSceneKey) => {
    const tl = timelineRef.current;
    if (!tl) return;
    setActiveScene(scene);
    setIsPlaying(true);
    tl.play(SCENE_TIMESTAMPS[scene]);
  };

  return (
    <div
      ref={rootRef}
      className="relative h-[100svh] w-full overflow-hidden bg-[#0E2238] select-none"
    >
      {/* Full-bleed anime ocean & golden-hour horizon background */}
      <div
        data-ocean-bg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 will-change-transform"
      >
        <Image
          src="/assets/one-piece/ocean-bg.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        {/* Subtle cinematic vignette for dialogue & logo contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#091828]/35 via-transparent to-[#091828]/55" />
      </div>

      {/* Scene 01: One Piece Logo */}
      <IntroLogo hasLogoAsset={hasLogoAsset} />

      {/* Scene 02: Luffy Dialogue (masked progressively by Scene 03) */}
      <LuffyDialogue hasLuffyAsset={hasLuffyAsset} />

      {/* Scene 03: Going Merry Layered Crossing */}
      <ShipTransition hasShipAsset={hasShipAsset} />

      {/* Scene 04: Cinematic Portfolio Wipe Reveal */}
      <PortfolioReveal mode={mode} />

      {/* Luffy Dialogue Voice Clip */}
      <audio
        ref={audioRef}
        src="/assets/music/yaaaaaa-i-m-gonna-become-the-king-of-the-pirates.mp3"
        preload="auto"
        muted={muted}
      />

      {/* Top-right Sound & Skip controls */}
      <div className="fixed right-4 top-4 z-50 flex items-center gap-2 sm:right-6 sm:top-6">
        {audioBlocked && !muted && (
          <button
            type="button"
            onClick={playVoice}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#202020]/15 bg-[#F5DB79] px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.08em] text-[#202020] shadow-md transition-colors hover:bg-[#FFFDF8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4B69F0]"
          >
            <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Play Voice</span>
          </button>
        )}

        <button
          type="button"
          onClick={() => {
            const nextMuted = !muted;
            setMuted(nextMuted);
            if (nextMuted) {
              stopVoice();
            } else if (activeScene === "dialogue") {
              const audio = audioRef.current;
              if (audio) {
                audio.muted = false;
                audio.play().catch(() => {});
              }
            }
          }}
          aria-label={muted ? "Unmute intro voice" : "Mute intro voice"}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#202020]/15 bg-[#FFFDF8]/90 text-[#202020] shadow-md backdrop-blur-sm transition-colors hover:bg-[#F5DB79] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4B69F0]"
        >
          {muted ? (
            <VolumeX className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Volume2 className="h-4 w-4" aria-hidden="true" />
          )}
        </button>

        <button
          type="button"
          onClick={handleSkip}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#202020]/15 bg-[#FFFDF8]/90 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.1em] text-[#202020] shadow-md backdrop-blur-sm transition-colors hover:bg-[#F5DB79] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4B69F0]"
        >
          <span>Skip Intro</span>
          <FastForward className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* Bottom Prototype & Scene Debug Controls (standalone prototype only) */}
      {mode === "standalone" && (
        <div
          style={{ bottom: "max(1rem, env(safe-area-inset-bottom))" }}
          className="fixed inset-x-4 z-50 mx-auto flex max-w-3xl flex-wrap items-center justify-center gap-2 rounded-2xl border border-[#202020]/15 bg-[#FFFDF8]/92 px-3 py-2.5 text-[#202020] shadow-lg backdrop-blur-md sm:rounded-full sm:px-4"
        >
          <button
            type="button"
            onClick={handleReplay}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#202020] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#FFFDF8] transition-colors hover:bg-[#4B69F0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4B69F0]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Replay</span>
          </button>

          <button
            type="button"
            onClick={handleTogglePlay}
            aria-label={isPlaying ? "Pause animation" : "Play animation"}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#202020]/15 bg-[#F5F0E8] text-[#202020] transition-colors hover:bg-[#F5DB79] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4B69F0]"
          >
            {isPlaying ? (
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Play className="ml-0.5 h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>

          <span
            aria-hidden="true"
            className="hidden h-4 w-px bg-[#202020]/15 sm:inline-block"
          />

          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {SCENE_BUTTONS.map((btn) => {
              const isCurrent = activeScene === btn.key;
              return (
                <button
                  key={btn.key}
                  type="button"
                  onClick={() => handleJumpScene(btn.key)}
                  className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.08em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4B69F0] ${
                    isCurrent
                      ? "bg-[#4B69F0] text-[#FFFDF8]"
                      : "bg-[#F5F0E8] text-[#5E5A54] hover:bg-[#EBE4D8] hover:text-[#202020]"
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
