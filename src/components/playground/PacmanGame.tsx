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

interface Ghost {
  id: string;
  pos: Point;
  dir: Direction;
  color: string;
  home: Point;
}

// 15x15 editorial maze: 1 = wall, 0 = pellet, 2 = power pellet, 3 = empty
const BASE_MAZE: number[][] = [
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  [1, 2, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 2, 1],
  [1, 0, 1, 1, 0, 1, 0, 1, 0, 1, 0, 1, 1, 0, 1],
  [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
  [1, 0, 1, 1, 0, 1, 1, 3, 1, 1, 0, 1, 1, 0, 1],
  [1, 0, 0, 0, 0, 1, 3, 3, 3, 1, 0, 0, 0, 0, 1],
  [1, 1, 1, 0, 0, 1, 3, 3, 3, 1, 0, 0, 1, 1, 1],
  [1, 0, 0, 0, 0, 0, 0, 3, 0, 0, 0, 0, 0, 0, 1],
  [1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1],
  [1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1],
  [1, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 1],
  [1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1],
  [1, 0, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 0, 1],
  [1, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 1],
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
];

const GRID_SIZE = BASE_MAZE.length;
const PACMAN_START: Point = { x: 7, y: 11 };

const INITIAL_GHOSTS: Ghost[] = [
  { id: "blinky", pos: { x: 7, y: 5 }, dir: "LEFT", color: "#ED665B", home: { x: 7, y: 5 } },
  { id: "pinky", pos: { x: 6, y: 6 }, dir: "RIGHT", color: "#EBAFC1", home: { x: 6, y: 6 } },
  { id: "inky", pos: { x: 8, y: 6 }, dir: "UP", color: "#4B69F0", home: { x: 8, y: 6 } },
];

const HIGH_SCORE_KEY = "adithyen_pacman_highscore";

const DIR_DELTAS: Record<Direction, Point> = {
  UP: { x: 0, y: -1 },
  DOWN: { x: 0, y: 1 },
  LEFT: { x: -1, y: 0 },
  RIGHT: { x: 1, y: 0 },
};

const ALL_DIRS: Direction[] = ["UP", "DOWN", "LEFT", "RIGHT"];

function cloneMaze(): number[][] {
  return BASE_MAZE.map((row) => [...row]);
}

function canMove(maze: number[][], p: Point): boolean {
  if (p.x < 0 || p.x >= GRID_SIZE || p.y < 0 || p.y >= GRID_SIZE) return false;
  return maze[p.y][p.x] !== 1;
}

function countPellets(maze: number[][]): number {
  let count = 0;
  for (const row of maze) {
    for (const cell of row) {
      if (cell === 0 || cell === 2) count++;
    }
  }
  return count;
}

export function PacmanGame() {
  const [maze, setMaze] = useState<number[][]>(() => cloneMaze());
  const [pacman, setPacman] = useState<Point>(PACMAN_START);
  const [dir, setDir] = useState<Direction>("RIGHT");
  const [ghosts, setGhosts] = useState<Ghost[]>(INITIAL_GHOSTS);
  const [running, setRunning] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [won, setWon] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [frightenedTicks, setFrightenedTicks] = useState(0);
  const [mouthOpen, setMouthOpen] = useState(true);

  const dirRef = useRef<Direction>("RIGHT");
  const nextDirRef = useRef<Direction>("RIGHT");
  const boardRef = useRef<HTMLDivElement>(null);

  // Hydration-safe localStorage read after mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(HIGH_SCORE_KEY);
      if (saved) {
        const parsed = Number(saved);
        if (!Number.isNaN(parsed) && parsed > 0) {
          const id = window.setTimeout(() => setHighScore(parsed), 0);
          return () => window.clearTimeout(id);
        }
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const updateScore = useCallback((points: number) => {
    setScore((prev) => {
      const next = prev + points;
      setHighScore((hs) => {
        const best = Math.max(hs, next);
        try {
          localStorage.setItem(HIGH_SCORE_KEY, String(best));
        } catch {
          // ignore
        }
        return best;
      });
      return next;
    });
  }, []);

  const resetGame = useCallback((autoStart = false) => {
    setMaze(cloneMaze());
    setPacman(PACMAN_START);
    setGhosts(INITIAL_GHOSTS.map((g) => ({ ...g, pos: { ...g.home } })));
    dirRef.current = "RIGHT";
    nextDirRef.current = "RIGHT";
    setDir("RIGHT");
    setScore(0);
    setLives(3);
    setFrightenedTicks(0);
    setGameOver(false);
    setWon(false);
    setRunning(autoStart);
  }, []);

  const queueDirection = useCallback((next: Direction) => {
    nextDirRef.current = next;
  }, []);

  const togglePlay = useCallback(() => {
    if (gameOver || won) {
      resetGame(true);
      return;
    }
    setRunning((prev) => !prev);
  }, [gameOver, won, resetGame]);

  // Game tick loop
  useEffect(() => {
    if (!running || gameOver || won) return;

    const timer = window.setInterval(() => {
      setMouthOpen((m) => !m);
      setFrightenedTicks((f) => (f > 0 ? f - 1 : 0));

      // Compute next Pac-Man position
      setPacman((prevPac) => {
        const tryNext = nextDirRef.current;
        const candidateNext = {
          x: prevPac.x + DIR_DELTAS[tryNext].x,
          y: prevPac.y + DIR_DELTAS[tryNext].y,
        };
        let activeDir = dirRef.current;
        let nextPac = prevPac;

        if (canMove(maze, candidateNext)) {
          activeDir = tryNext;
          dirRef.current = tryNext;
          setDir(tryNext);
          nextPac = candidateNext;
        } else {
          const curCandidate = {
            x: prevPac.x + DIR_DELTAS[activeDir].x,
            y: prevPac.y + DIR_DELTAS[activeDir].y,
          };
          if (canMove(maze, curCandidate)) {
            nextPac = curCandidate;
          }
        }

        // Eat pellet / power pellet
        const cell = maze[nextPac.y][nextPac.x];
        if (cell === 0 || cell === 2) {
          const nextMaze = maze.map((r) => [...r]);
          nextMaze[nextPac.y][nextPac.x] = 3;
          setMaze(nextMaze);
          updateScore(cell === 2 ? 50 : 10);
          if (cell === 2) {
            setFrightenedTicks(28);
          }
          if (countPellets(nextMaze) === 0) {
            setRunning(false);
            setWon(true);
          }
        }

        // Move ghosts and check collisions
        setGhosts((prevGhosts) => {
          const updatedGhosts = prevGhosts.map((g) => {
            const validDirs = ALL_DIRS.filter((d) => {
              const np = {
                x: g.pos.x + DIR_DELTAS[d].x,
                y: g.pos.y + DIR_DELTAS[d].y,
              };
              return canMove(maze, np);
            });
            const opposite: Record<Direction, Direction> = {
              UP: "DOWN",
              DOWN: "UP",
              LEFT: "RIGHT",
              RIGHT: "LEFT",
            };
            const forwardDirs = validDirs.filter((d) => d !== opposite[g.dir]);
            const choices = forwardDirs.length > 0 ? forwardDirs : validDirs;
            const chosen =
              choices[Math.floor(Math.random() * choices.length)] ?? g.dir;
            return {
              ...g,
              dir: chosen,
              pos: {
                x: g.pos.x + DIR_DELTAS[chosen].x,
                y: g.pos.y + DIR_DELTAS[chosen].y,
              },
            };
          });

          // Check ghost collision against nextPac
          for (let i = 0; i < updatedGhosts.length; i++) {
            const g = updatedGhosts[i];
            const hit =
              (g.pos.x === nextPac.x && g.pos.y === nextPac.y) ||
              (g.pos.x === prevPac.x && g.pos.y === prevPac.y);
            if (hit) {
              if (frightenedTicks > 0) {
                updateScore(100);
                updatedGhosts[i] = { ...g, pos: { ...g.home } };
              } else {
                setLives((l) => {
                  const rem = l - 1;
                  if (rem <= 0) {
                    setRunning(false);
                    setGameOver(true);
                  } else {
                    setPacman(PACMAN_START);
                    dirRef.current = "RIGHT";
                    nextDirRef.current = "RIGHT";
                    setDir("RIGHT");
                  }
                  return rem;
                });
                break;
              }
            }
          }

          return updatedGhosts;
        });

        return nextPac;
      });
    }, 175);

    return () => window.clearInterval(timer);
  }, [running, gameOver, won, maze, frightenedTicks, updateScore]);

  // Keyboard controls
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
          queueDirection("UP");
          if (!running && !gameOver && !won) setRunning(true);
          break;
        case "ArrowDown":
        case "s":
        case "S":
          e.preventDefault();
          queueDirection("DOWN");
          if (!running && !gameOver && !won) setRunning(true);
          break;
        case "ArrowLeft":
        case "a":
        case "A":
          e.preventDefault();
          queueDirection("LEFT");
          if (!running && !gameOver && !won) setRunning(true);
          break;
        case "ArrowRight":
        case "d":
        case "D":
          e.preventDefault();
          queueDirection("RIGHT");
          if (!running && !gameOver && !won) setRunning(true);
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
  }, [running, gameOver, won, queueDirection, togglePlay]);

  const pacRotation: Record<Direction, number> = {
    RIGHT: 0,
    DOWN: 90,
    LEFT: 180,
    UP: -90,
  };

  return (
    <div
      ref={boardRef}
      tabIndex={0}
      aria-label="Retro Scrapbook Pac-Man Arcade"
      className="relative mx-auto w-full max-w-[740px] rounded-[var(--radius-lg)] border-2 border-[var(--border-strong)] bg-[var(--bg-paper)] p-4 shadow-[var(--shadow-sticker)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)] sm:p-6"
    >
      {/* Top Status Bar */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2.5 border-b border-[var(--border-hairline)] pb-3">
        <div className="flex flex-wrap items-center gap-2">
          <EditorialLabel accent="yellow">Pac-Man Arcade</EditorialLabel>
          <EditorialLabel accent="cobalt">Score: {score}</EditorialLabel>
          <EditorialLabel accent="sage">Best: {highScore}</EditorialLabel>
          <EditorialLabel accent="coral">Lives: {lives}</EditorialLabel>
        </div>

        <button
          type="button"
          onClick={() => resetGame(false)}
          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-cream)] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.07em] text-[var(--text-charcoal)] transition-colors hover:bg-[var(--accent-orange)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
        >
          <RotateCcw className="h-3 w-3" aria-hidden="true" />
          <span>Reset</span>
        </button>
      </div>

      {/* Main Split: Maze + Compact Controller */}
      <div className="flex flex-col items-center justify-center gap-5 md:flex-row md:items-center md:justify-center md:gap-6">
        {/* Maze Board */}
        <div className="flex w-full max-w-[400px] justify-center sm:w-[420px]">
          <div
            className="relative aspect-square w-full overflow-hidden rounded-[var(--radius-md)] border-2 border-[var(--text-charcoal)] bg-[var(--bg-cream)] p-1 shadow-[var(--shadow-paper)]"
            style={{
              display: "grid",
              gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))`,
              gridTemplateRows: `repeat(${GRID_SIZE}, minmax(0, 1fr))`,
            }}
          >
            {maze.map((row, y) =>
              row.map((cell, x) => {
                const isPac = pacman.x === x && pacman.y === y;
                const ghostHere = ghosts.find((g) => g.pos.x === x && g.pos.y === y);

                return (
                  <div
                    key={`${x}-${y}`}
                    className={`relative flex items-center justify-center ${
                      cell === 1
                        ? "rounded-[2px] bg-[#202020]"
                        : "bg-transparent"
                    }`}
                  >
                    {/* Pellet */}
                    {cell === 0 && !isPac && !ghostHere && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-cobalt)]/70" />
                    )}
                    {/* Power Pellet */}
                    {cell === 2 && !isPac && !ghostHere && (
                      <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[var(--accent-orange)] ring-1 ring-[#202020]" />
                    )}

                    {/* Pac-Man */}
                    {isPac && (
                      <span
                        style={{
                          transform: `rotate(${pacRotation[dir]}deg)`,
                          clipPath: mouthOpen
                            ? "polygon(50% 50%, 100% 15%, 100% 0%, 0% 0%, 0% 100%, 100% 100%, 100% 85%)"
                            : undefined,
                        }}
                        className="z-10 h-[82%] w-[82%] rounded-full bg-[#F5DB79] ring-1 ring-[#202020]"
                      />
                    )}

                    {/* Ghost */}
                    {ghostHere && !isPac && (
                      <span
                        style={{
                          backgroundColor:
                            frightenedTicks > 0 ? "#A9B99A" : ghostHere.color,
                        }}
                        className="z-10 flex h-[80%] w-[80%] items-center justify-center gap-0.5 rounded-t-full rounded-b-[2px] ring-1 ring-[#202020]"
                      >
                        <span className="h-1 w-1 rounded-full bg-white" />
                        <span className="h-1 w-1 rounded-full bg-white" />
                      </span>
                    )}
                  </div>
                );
              })
            )}

            {/* Start / Win / Game Over Overlay */}
            {(!running || gameOver || won) && (
              <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-2.5 bg-[var(--bg-cream)]/88 p-5 text-center backdrop-blur-[2px]">
                <Sticker
                  id={won ? "yellow-star" : gameOver ? "pixel-heart" : "gaming-controller"}
                  width={56}
                  decorative
                  interactive={false}
                />
                <h4 className="font-display text-xl font-bold text-[var(--text-charcoal)]">
                  {won ? "MAZE CLEARED!" : gameOver ? "GAME OVER!" : "PAC-MAN ARCADE"}
                </h4>
                <p className="font-handwritten text-lg text-[var(--text-secondary)]">
                  {won || gameOver
                    ? `Score: ${score} pts`
                    : "Arrow keys, WASD, or compact D-pad"}
                </p>
                <button
                  type="button"
                  onClick={() => (gameOver || won ? resetGame(true) : setRunning(true))}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--text-charcoal)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--bg-paper)] transition-colors hover:bg-[var(--accent-cobalt)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
                >
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{gameOver || won ? "Play Again" : "Start Game"}</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Compact Controller Panel */}
        <div className="flex shrink-0 flex-col items-center gap-3.5">
          <div className="flex items-center gap-3">
            <InteractiveSticker
              id="gaming-controller"
              width={56}
              rotation={-6}
              hoverLabel="PLAYER ONE"
            />
            <div className="text-left">
              <p className="font-display text-sm font-bold text-[var(--text-charcoal)]">
                Mini Controller
              </p>
              <p className="text-[11px] text-[var(--text-secondary)]">
                {frightenedTicks > 0 ? "Power Mode!" : `Dir: ${dir}`}
              </p>
            </div>
          </div>

          {/* Small Compact D-Pad (h-9 w-9) */}
          <div
            className="grid grid-cols-3 gap-1.5 rounded-[var(--radius-md)] border border-[var(--border-hairline)] bg-[var(--bg-cream)] p-2.5 shadow-sm"
            role="group"
            aria-label="Pac-Man direction controller"
          >
            <div />
            <button
              type="button"
              onClick={() => {
                queueDirection("UP");
                if (!running && !gameOver && !won) setRunning(true);
              }}
              aria-label="Move Up"
              className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--bg-paper)] text-[var(--text-charcoal)] transition-colors hover:bg-[var(--accent-yellow)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </button>
            <div />

            <button
              type="button"
              onClick={() => {
                queueDirection("LEFT");
                if (!running && !gameOver && !won) setRunning(true);
              }}
              aria-label="Move Left"
              className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--bg-paper)] text-[var(--text-charcoal)] transition-colors hover:bg-[var(--accent-yellow)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={togglePlay}
              aria-label={running ? "Pause Pac-Man" : "Start or resume Pac-Man"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--text-charcoal)] text-[var(--bg-paper)] transition-colors hover:bg-[var(--accent-cobalt)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
            >
              {running ? (
                <Pause className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Play className="ml-0.5 h-4 w-4" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                queueDirection("RIGHT");
                if (!running && !gameOver && !won) setRunning(true);
              }}
              aria-label="Move Right"
              className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--bg-paper)] text-[var(--text-charcoal)] transition-colors hover:bg-[var(--accent-yellow)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <div />
            <button
              type="button"
              onClick={() => {
                queueDirection("DOWN");
                if (!running && !gameOver && !won) setRunning(true);
              }}
              aria-label="Move Down"
              className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--bg-paper)] text-[var(--text-charcoal)] transition-colors hover:bg-[var(--accent-yellow)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
            >
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </button>
            <div />
          </div>
        </div>
      </div>
    </div>
  );
}
