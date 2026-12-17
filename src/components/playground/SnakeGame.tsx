"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Pause,
  Play,
  RotateCcw,
} from "lucide-react";
import { EditorialLabel } from "@/components/typography/EditorialLabel";
import { InteractiveSticker } from "@/components/stickers/InteractiveSticker";
import { Sticker } from "@/components/stickers/Sticker";

interface Point {
  x: number;
  y: number;
}

type Direction = "UP" | "DOWN" | "LEFT" | "RIGHT";
type SpeedPreset = "chill" | "normal" | "fast";

const GRID_SIZE = 18;
const SPEED_MS: Record<SpeedPreset, number> = {
  chill: 165,
  normal: 120,
  fast: 82,
};

const INITIAL_SNAKE: Point[] = [
  { x: 9, y: 9 },
  { x: 8, y: 9 },
  { x: 7, y: 9 },
];

const HIGH_SCORE_KEY = "adithyen_snake_highscore";

function spawnFood(snake: Point[]): Point {
  const occupied = new Set(snake.map((p) => `${p.x},${p.y}`));
  const free: Point[] = [];
  for (let x = 0; x < GRID_SIZE; x++) {
    for (let y = 0; y < GRID_SIZE; y++) {
      if (!occupied.has(`${x},${y}`)) free.push({ x, y });
    }
  }
  if (free.length === 0) return { x: 0, y: 0 };
  return free[Math.floor(Math.random() * free.length)];
}

export function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Point>({ x: 13, y: 9 });
  const [direction, setDirection] = useState<Direction>("RIGHT");
  const [running, setRunning] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState<number>(() => {
    if (typeof window === "undefined") return 0;
    try {
      const saved = localStorage.getItem(HIGH_SCORE_KEY);
      return saved ? Number(saved) || 0 : 0;
    } catch {
      return 0;
    }
  });
  const [speed, setSpeed] = useState<SpeedPreset>("normal");

  const dirRef = useRef<Direction>("RIGHT");
  const nextDirRef = useRef<Direction>("RIGHT");
  const boardRef = useRef<HTMLDivElement>(null);

  const changeDirection = useCallback((next: Direction) => {
    const cur = dirRef.current;
    if (
      (cur === "UP" && next === "DOWN") ||
      (cur === "DOWN" && next === "UP") ||
      (cur === "LEFT" && next === "RIGHT") ||
      (cur === "RIGHT" && next === "LEFT")
    ) {
      return;
    }
    nextDirRef.current = next;
    setDirection(next);
  }, []);

  const resetGame = useCallback((autoStart = false) => {
    setSnake(INITIAL_SNAKE);
    setFood(spawnFood(INITIAL_SNAKE));
    dirRef.current = "RIGHT";
    nextDirRef.current = "RIGHT";
    setDirection("RIGHT");
    setScore(0);
    setGameOver(false);
    setRunning(autoStart);
  }, []);

  const togglePlay = useCallback(() => {
    if (gameOver) {
      resetGame(true);
      return;
    }
    setRunning((prev) => !prev);
  }, [gameOver, resetGame]);

  // Game tick loop
  useEffect(() => {
    if (!running || gameOver) return;

    const timer = window.setInterval(() => {
      setSnake((prevSnake) => {
        const activeDir = nextDirRef.current;
        dirRef.current = activeDir;

        const head = prevSnake[0];
        const nextHead: Point = {
          x:
            activeDir === "LEFT"
              ? head.x - 1
              : activeDir === "RIGHT"
                ? head.x + 1
                : head.x,
          y:
            activeDir === "UP"
              ? head.y - 1
              : activeDir === "DOWN"
                ? head.y + 1
                : head.y,
        };

        // Wall collision
        if (
          nextHead.x < 0 ||
          nextHead.x >= GRID_SIZE ||
          nextHead.y < 0 ||
          nextHead.y >= GRID_SIZE
        ) {
          setRunning(false);
          setGameOver(true);
          return prevSnake;
        }

        const ateFood = nextHead.x === food.x && nextHead.y === food.y;
        const bodyToCheck = ateFood ? prevSnake : prevSnake.slice(0, -1);

        // Self collision
        if (bodyToCheck.some((p) => p.x === nextHead.x && p.y === nextHead.y)) {
          setRunning(false);
          setGameOver(true);
          return prevSnake;
        }

        const grown = [nextHead, ...prevSnake];
        if (ateFood) {
          setScore((s) => {
            const nextScore = s + 10;
            setHighScore((hs) => {
              const best = Math.max(hs, nextScore);
              try {
                localStorage.setItem(HIGH_SCORE_KEY, String(best));
              } catch {
                // ignore storage errors
              }
              return best;
            });
            return nextScore;
          });
          setFood(spawnFood(grown));
          return grown;
        }

        grown.pop();
        return grown;
      });
    }, SPEED_MS[speed]);

    return () => window.clearInterval(timer);
  }, [running, gameOver, food, speed]);

  // Keyboard controls when board is focused or game is running
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const boardFocused =
        boardRef.current && boardRef.current.contains(document.activeElement);
      if (!running && !boardFocused) return;

      switch (e.key) {
        case "ArrowUp":
        case "w":
        case "W":
          e.preventDefault();
          changeDirection("UP");
          if (!running && !gameOver) setRunning(true);
          break;
        case "ArrowDown":
        case "s":
        case "S":
          e.preventDefault();
          changeDirection("DOWN");
          if (!running && !gameOver) setRunning(true);
          break;
        case "ArrowLeft":
        case "a":
        case "A":
          e.preventDefault();
          changeDirection("LEFT");
          if (!running && !gameOver) setRunning(true);
          break;
        case "ArrowRight":
        case "d":
        case "D":
          e.preventDefault();
          changeDirection("RIGHT");
          if (!running && !gameOver) setRunning(true);
          break;
        case " ":
          if (boardFocused) {
            e.preventDefault();
            togglePlay();
          }
          break;
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [running, gameOver, changeDirection, togglePlay]);

  return (
    <div
      ref={boardRef}
      tabIndex={0}
      aria-label="Retro Scrapbook Snake Game"
      className="relative rounded-[var(--radius-lg)] border-2 border-[var(--border-strong)] bg-[var(--bg-paper)] p-5 shadow-[var(--shadow-sticker)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)] sm:p-7"
    >
      {/* Top Header Bar */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <EditorialLabel accent="cobalt">Arcade Desk</EditorialLabel>
          <EditorialLabel accent="yellow">Score: {score}</EditorialLabel>
          <EditorialLabel accent="sage">Best: {highScore}</EditorialLabel>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(["chill", "normal", "fast"] as SpeedPreset[]).map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => setSpeed(preset)}
              aria-pressed={speed === preset}
              className={`rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.07em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)] ${
                speed === preset
                  ? "border-[var(--text-charcoal)] bg-[var(--text-charcoal)] text-[var(--bg-paper)]"
                  : "border-[var(--border-hairline)] bg-[var(--bg-cream)] text-[var(--text-secondary)] hover:text-[var(--text-charcoal)]"
              }`}
            >
              {preset}
            </button>
          ))}
        </div>
      </div>

      {/* Main Split: Game Board + Controls & Stickers */}
      <div className="grid items-center gap-8 lg:grid-cols-12">
        {/* Left: Snake Grid Canvas */}
        <div className="flex justify-center lg:col-span-7">
          <div
            className="relative aspect-square w-full max-w-[420px] overflow-hidden rounded-[var(--radius-md)] border-2 border-[var(--text-charcoal)] bg-[var(--bg-cream)] shadow-[var(--shadow-paper)]"
            style={{
              display: "grid",
              gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))`,
              gridTemplateRows: `repeat(${GRID_SIZE}, minmax(0, 1fr))`,
              backgroundImage:
                "radial-gradient(rgba(32, 32, 32, 0.14) 1px, transparent 1px)",
              backgroundSize: `${100 / GRID_SIZE}% ${100 / GRID_SIZE}%`,
            }}
          >
            {/* Food */}
            <div
              style={{
                gridColumnStart: food.x + 1,
                gridRowStart: food.y + 1,
              }}
              className="flex items-center justify-center p-[2px]"
            >
              <span className="h-full w-full rounded-full bg-[var(--accent-coral)] shadow-sm ring-2 ring-[var(--bg-paper)]" />
            </div>

            {/* Snake Segments */}
            {snake.map((seg, idx) => {
              const isHead = idx === 0;
              return (
                <div
                  key={`${seg.x}-${seg.y}-${idx}`}
                  style={{
                    gridColumnStart: seg.x + 1,
                    gridRowStart: seg.y + 1,
                  }}
                  className="p-[1.5px]"
                >
                  <div
                    className={`h-full w-full rounded-[4px] ${
                      isHead
                        ? "bg-[var(--accent-cobalt)] ring-1 ring-[var(--text-charcoal)]"
                        : "bg-[var(--accent-sage)]"
                    }`}
                  />
                </div>
              );
            })}

            {/* Start / Game Over Overlay */}
            {(!running || gameOver) && (
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[var(--bg-cream)]/85 p-6 text-center backdrop-blur-[2px]">
                <Sticker
                  id={gameOver ? "pixel-heart" : "retro-computer"}
                  width={68}
                  decorative
                  interactive={false}
                />
                <h4 className="font-display text-2xl font-bold text-[var(--text-charcoal)]">
                  {gameOver ? "GAME OVER!" : "RETRO SNAKE"}
                </h4>
                <p className="font-handwritten text-xl text-[var(--text-secondary)]">
                  {gameOver
                    ? `Final score: ${score} pts`
                    : "Use Arrow keys, WASD, or the D-pad"}
                </p>
                <button
                  type="button"
                  onClick={() => (gameOver ? resetGame(true) : setRunning(true))}
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--text-charcoal)] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.09em] text-[var(--bg-paper)] transition-colors hover:bg-[var(--accent-cobalt)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
                >
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{gameOver ? "Play Again" : "Start Game"}</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right: Controls, Touch D-Pad & Scrapbook Flair */}
        <div className="flex flex-col items-center justify-between gap-6 lg:col-span-5">
          <div className="flex items-center gap-4">
            <InteractiveSticker
              id="gaming-controller"
              width={76}
              rotation={-6}
              hoverLabel="PLAYER ONE"
            />
            <div className="text-left">
              <p className="font-display text-lg font-bold text-[var(--text-charcoal)]">
                Controls
              </p>
              <p className="text-xs text-[var(--text-secondary)]">
                Direction: <span className="font-semibold text-[var(--text-charcoal)]">{direction}</span>
              </p>
              <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                Arrow keys / WASD / D-Pad
              </p>
            </div>
          </div>

          {/* Touch-Friendly D-Pad */}
          <div className="grid grid-cols-3 gap-2" role="group" aria-label="Snake direction controls">
            <div />
            <button
              type="button"
              onClick={() => {
                changeDirection("UP");
                if (!running && !gameOver) setRunning(true);
              }}
              aria-label="Move Up"
              className="inline-flex h-12 w-12 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--bg-cream)] text-[var(--text-charcoal)] shadow-sm transition-colors hover:bg-[var(--accent-yellow)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
            >
              <ArrowUp className="h-5 w-5" aria-hidden="true" />
            </button>
            <div />

            <button
              type="button"
              onClick={() => {
                changeDirection("LEFT");
                if (!running && !gameOver) setRunning(true);
              }}
              aria-label="Move Left"
              className="inline-flex h-12 w-12 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--bg-cream)] text-[var(--text-charcoal)] shadow-sm transition-colors hover:bg-[var(--accent-yellow)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
            >
              <ArrowLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={togglePlay}
              aria-label={running ? "Pause game" : "Start or resume game"}
              className="inline-flex h-12 w-12 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--text-charcoal)] text-[var(--bg-paper)] shadow-sm transition-colors hover:bg-[var(--accent-cobalt)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
            >
              {running ? (
                <Pause className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Play className="ml-0.5 h-5 w-5" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                changeDirection("RIGHT");
                if (!running && !gameOver) setRunning(true);
              }}
              aria-label="Move Right"
              className="inline-flex h-12 w-12 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--bg-cream)] text-[var(--text-charcoal)] shadow-sm transition-colors hover:bg-[var(--accent-yellow)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
            >
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </button>

            <div />
            <button
              type="button"
              onClick={() => {
                changeDirection("DOWN");
                if (!running && !gameOver) setRunning(true);
              }}
              aria-label="Move Down"
              className="inline-flex h-12 w-12 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--bg-cream)] text-[var(--text-charcoal)] shadow-sm transition-colors hover:bg-[var(--accent-yellow)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
            >
              <ArrowDown className="h-5 w-5" aria-hidden="true" />
            </button>
            <div />
          </div>

          <button
            type="button"
            onClick={() => resetGame(false)}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-cream)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--text-charcoal)] transition-colors hover:bg-[var(--accent-orange)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset Game</span>
          </button>
        </div>
      </div>
    </div>
  );
}
