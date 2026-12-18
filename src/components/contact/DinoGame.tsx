"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import { PaperCard } from "@/components/scrapbook/PaperCard";
import { EditorialLabel } from "@/components/typography/EditorialLabel";

const CANVAS_W = 420;
const CANVAS_H = 150;
const GROUND_Y = 122;
const DINO_X = 36;
const DINO_W = 24;
const DINO_H = 28;
const GRAVITY = 0.65;
const JUMP_VY = -10.8;

interface Obstacle {
  x: number;
  w: number;
  h: number;
}

const BEST_STORAGE_KEY = "adithyen-dino-best-v1";

export function DinoGame() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);

  const [running, setRunning] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);

  const stateRef = useRef({
    dinoY: GROUND_Y - DINO_H,
    vy: 0,
    obstacles: [] as Obstacle[],
    spawnTimer: 45,
    speed: 4.4,
    score: 0,
    frame: 0,
  });

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const saved = window.localStorage.getItem(BEST_STORAGE_KEY);
        if (saved) {
          const parsed = Number(saved);
          if (Number.isFinite(parsed) && parsed > 0) {
            setBest(parsed);
          }
        }
      } catch {
        // Ignore storage errors
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const resetAndStart = useCallback(() => {
    stateRef.current = {
      dinoY: GROUND_Y - DINO_H,
      vy: 0,
      obstacles: [{ x: CANVAS_W + 40, w: 14, h: 26 }],
      spawnTimer: 65,
      speed: 4.4,
      score: 0,
      frame: 0,
    };
    setScore(0);
    setGameOver(false);
    setRunning(true);
  }, []);

  const jump = useCallback(() => {
    if (!running || gameOver) {
      resetAndStart();
      return;
    }
    const s = stateRef.current;
    if (s.dinoY >= GROUND_Y - DINO_H - 1) {
      s.vy = JUMP_VY;
    }
  }, [running, gameOver, resetAndStart]);

  // Draw static idle/gameOver frame or animate while running
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const drawDino = (y: number, legFrame: number) => {
      ctx.fillStyle = "#202020";
      // Body + head (clean pixel-inspired dino)
      ctx.fillRect(DINO_X + 4, y + 6, 14, 15);
      ctx.fillRect(DINO_X + 10, y, 13, 10);
      // Tail
      ctx.fillRect(DINO_X, y + 10, 5, 7);
      // Eye
      ctx.fillStyle = "#FFFDF8";
      ctx.fillRect(DINO_X + 18, y + 2, 2.5, 2.5);
      // Legs
      ctx.fillStyle = "#202020";
      if (y < GROUND_Y - DINO_H - 1) {
        ctx.fillRect(DINO_X + 6, y + 21, 3, 6);
        ctx.fillRect(DINO_X + 13, y + 21, 3, 6);
      } else if (legFrame % 2 === 0) {
        ctx.fillRect(DINO_X + 6, y + 21, 3, 7);
        ctx.fillRect(DINO_X + 13, y + 21, 3, 4);
      } else {
        ctx.fillRect(DINO_X + 6, y + 21, 3, 4);
        ctx.fillRect(DINO_X + 13, y + 21, 3, 7);
      }
    };

    const drawFrame = () => {
      const s = stateRef.current;
      ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);

      // Subtle paper sky dots/clouds
      ctx.fillStyle = "rgba(119, 115, 109, 0.22)";
      const cloudOffset = (s.frame * 0.6) % (CANVAS_W + 80);
      ctx.fillRect(CANVAS_W - cloudOffset, 24, 28, 6);
      ctx.fillRect(CANVAS_W - cloudOffset + 6, 19, 14, 5);

      // Ground line
      ctx.strokeStyle = "#202020";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, GROUND_Y);
      ctx.lineTo(CANVAS_W, GROUND_Y);
      ctx.stroke();

      // Obstacles (cacti)
      for (const ob of s.obstacles) {
        ctx.fillStyle = "#2B59C3";
        ctx.fillRect(ob.x, GROUND_Y - ob.h, ob.w, ob.h);
        ctx.fillStyle = "#202020";
        ctx.fillRect(ob.x + 2, GROUND_Y - ob.h + 2, 2, ob.h - 4);
      }

      drawDino(s.dinoY, Math.floor(s.frame / 6));
    };

    if (!running || gameOver) {
      drawFrame();
      return;
    }

    let rafId = 0;
    const tick = () => {
      const s = stateRef.current;
      s.frame += 1;

      // Dino physics
      s.vy += GRAVITY;
      s.dinoY = Math.min(GROUND_Y - DINO_H, s.dinoY + s.vy);
      if (s.dinoY >= GROUND_Y - DINO_H) {
        s.vy = 0;
      }

      // Move & spawn obstacles
      s.speed = Math.min(7.8, 4.4 + s.score * 0.004);
      s.obstacles = s.obstacles
        .map((ob) => ({ ...ob, x: ob.x - s.speed }))
        .filter((ob) => ob.x + ob.w > -10);

      s.spawnTimer -= 1;
      if (s.spawnTimer <= 0) {
        const h = 20 + ((s.frame * 7) % 16);
        const w = 12 + ((s.frame * 3) % 8);
        s.obstacles.push({ x: CANVAS_W + 16, w, h });
        s.spawnTimer = 55 + ((s.frame * 11) % 38);
      }

      // Collision check (forgiving hitbox)
      const dinoBox = {
        x: DINO_X + 5,
        y: s.dinoY + 4,
        w: DINO_W - 8,
        h: DINO_H - 6,
      };
      for (const ob of s.obstacles) {
        const hit =
          dinoBox.x < ob.x + ob.w - 2 &&
          dinoBox.x + dinoBox.w > ob.x + 2 &&
          dinoBox.y + dinoBox.h > GROUND_Y - ob.h + 2;
        if (hit) {
          setRunning(false);
          setGameOver(true);
          const finalScore = Math.floor(s.score);
          setBest((prev) => {
            const nextBest = Math.max(prev, finalScore);
            try {
              window.localStorage.setItem(BEST_STORAGE_KEY, String(nextBest));
            } catch {
              // Ignore storage errors
            }
            return nextBest;
          });
          drawFrame();
          return;
        }
      }

      s.score += 0.25;
      if (s.frame % 4 === 0) {
        setScore(Math.floor(s.score));
      }

      drawFrame();
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [running, gameOver]);

  // Keyboard Space / ArrowUp when focused
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const focused =
        cardRef.current && cardRef.current.contains(document.activeElement);
      if (!focused && !running) return;
      if (e.key === " " || e.key === "ArrowUp") {
        e.preventDefault();
        jump();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [jump, running]);

  return (
    <PaperCard
      variant="paper"
      rotation={0.5}
      withTape
      className="flex flex-col gap-2.5 p-3.5 sm:p-4"
    >
      <div
        ref={cardRef}
        tabIndex={0}
        aria-label="Dino Runner mini game. Press Space or tap to jump."
        className="flex flex-col gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <EditorialLabel accent="sage">DINO RUN</EditorialLabel>
            <EditorialLabel accent="cobalt">SCORE: {score}</EditorialLabel>
            <EditorialLabel accent="yellow">BEST: {best}</EditorialLabel>
          </div>

          <button
            type="button"
            onClick={resetAndStart}
            aria-label="Restart Dino Run"
            className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg-cream)] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-[var(--text-charcoal)] transition-colors hover:bg-[var(--accent-yellow)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>

        <button
          type="button"
          onClick={jump}
          className="relative w-full overflow-hidden rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--bg-cream)] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
        >
          <canvas
            ref={canvasRef}
            width={CANVAS_W}
            height={CANVAS_H}
            className="block h-[130px] w-full sm:h-[144px]"
          />

          {(!running || gameOver) && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-[var(--bg-cream)]/70 backdrop-blur-[1px]">
              <span className="font-display text-sm font-bold uppercase tracking-[0.08em] text-[var(--text-charcoal)]">
                {gameOver ? "GAME OVER — TAP TO RETRY" : "TAP OR SPACE TO JUMP"}
              </span>
              <span className="font-handwritten text-base text-[var(--accent-cobalt)]">
                dodge the obstacles
              </span>
            </div>
          )}
        </button>
      </div>
    </PaperCard>
  );
}
