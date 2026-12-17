"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { RotateCcw, RotateCw, RefreshCw } from "lucide-react";
import { Sticker } from "@/components/stickers/Sticker";
import { EditorialLabel } from "@/components/typography/EditorialLabel";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SPRING_PLAYFUL } from "@/lib/motion";
import type { StickerId } from "@/types/assets";

interface CanvasSticker {
  id: StickerId;
  label: string;
  x: number; // percentage 8..82
  y: number; // percentage 10..74
  rotation: number;
  width: number;
}

const INITIAL_STICKERS: CanvasSticker[] = [
  { id: "coffee-cup", label: "Coffee Cup", x: 10, y: 16, rotation: -8, width: 84 },
  { id: "laptop-code", label: "Laptop", x: 34, y: 12, rotation: 5, width: 92 },
  { id: "python", label: "Python", x: 64, y: 14, rotation: -6, width: 74 },
  { id: "gemini", label: "Gemini AI", x: 78, y: 46, rotation: 10, width: 74 },
  { id: "react", label: "React", x: 18, y: 56, rotation: 8, width: 74 },
  { id: "gaming-controller", label: "Controller", x: 46, y: 54, rotation: -5, width: 88 },
  { id: "yellow-star", label: "Star", x: 62, y: 66, rotation: 14, width: 56 },
  { id: "pixel-heart", label: "Pixel Heart", x: 8, y: 38, rotation: -10, width: 60 },
];

export function StickerPlayground() {
  const constraintsRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [stickers, setStickers] = useState<CanvasSticker[]>(INITIAL_STICKERS);
  const [selectedId, setSelectedId] = useState<StickerId>("coffee-cup");
  const [resetCount, setResetCount] = useState(0);

  const selected = stickers.find((s) => s.id === selectedId) ?? stickers[0];

  const rotateSelected = (delta: number) => {
    setStickers((prev) =>
      prev.map((s) =>
        s.id === selected.id ? { ...s, rotation: s.rotation + delta } : s
      )
    );
  };

  const nudgeSelected = (dx: number, dy: number) => {
    setStickers((prev) =>
      prev.map((s) =>
        s.id === selected.id
          ? {
              ...s,
              x: Math.max(4, Math.min(82, s.x + dx)),
              y: Math.max(6, Math.min(76, s.y + dy)),
            }
          : s
      )
    );
  };

  const handleReset = () => {
    setStickers(INITIAL_STICKERS);
    setSelectedId("coffee-cup");
    setResetCount((c) => c + 1);
  };

  const handleKeyDown = (e: React.KeyboardEvent, id: StickerId) => {
    setSelectedId(id);
    switch (e.key) {
      case "ArrowLeft":
        e.preventDefault();
        nudgeSelected(-4, 0);
        break;
      case "ArrowRight":
        e.preventDefault();
        nudgeSelected(4, 0);
        break;
      case "ArrowUp":
        e.preventDefault();
        nudgeSelected(0, -4);
        break;
      case "ArrowDown":
        e.preventDefault();
        nudgeSelected(0, 4);
        break;
      case "[":
        e.preventDefault();
        rotateSelected(-15);
        break;
      case "]":
        e.preventDefault();
        rotateSelected(15);
        break;
    }
  };

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius-md)] border border-[var(--border-hairline)] bg-[var(--bg-paper)] px-4 py-3 shadow-[var(--shadow-paper)]">
        <div className="flex flex-wrap items-center gap-2.5">
          <EditorialLabel accent="yellow">Interactive Lab</EditorialLabel>
          <span className="text-xs font-medium text-[var(--text-secondary)]">
            Drag stickers, or focus &amp; use arrow keys +{" "}
            <kbd className="rounded border border-[var(--border-hairline)] bg-[var(--bg-cream)] px-1 text-[10px]">
              [
            </kbd>{" "}
            <kbd className="rounded border border-[var(--border-hairline)] bg-[var(--bg-cream)] px-1 text-[10px]">
              ]
            </kbd>{" "}
            to rotate
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-[var(--text-charcoal)]">
            Selected: {selected.label} ({selected.rotation}°)
          </span>

          <button
            type="button"
            onClick={() => rotateSelected(-15)}
            aria-label={`Rotate ${selected.label} counter-clockwise`}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-cream)] text-[var(--text-charcoal)] transition-colors hover:bg-[var(--accent-yellow)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => rotateSelected(15)}
            aria-label={`Rotate ${selected.label} clockwise`}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-cream)] text-[var(--text-charcoal)] transition-colors hover:bg-[var(--accent-yellow)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
          >
            <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-paper)] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.07em] text-[var(--text-charcoal)] transition-colors hover:bg-[var(--accent-orange)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
          >
            <RefreshCw className="h-3 w-3" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Draggable Scrapbook Canvas */}
      <div
        ref={constraintsRef}
        key={resetCount}
        aria-label="Interactive sticker playground canvas"
        className="relative h-[340px] w-full overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-strong)] bg-[var(--bg-paper)] shadow-[var(--shadow-paper)] sm:h-[400px]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(32, 32, 32, 0.12) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      >
        <div className="pointer-events-none absolute left-4 top-3 z-0">
          <span className="font-handwritten text-lg text-[var(--text-secondary)]">
            rearrange my desk stickers →
          </span>
        </div>

        {stickers.map((item) => {
          const isSelected = item.id === selected.id;
          return (
            <motion.button
              key={item.id}
              type="button"
              drag={!reducedMotion}
              dragConstraints={constraintsRef}
              dragElastic={0.08}
              dragMomentum={!reducedMotion}
              onPointerDown={() => setSelectedId(item.id)}
              onFocus={() => setSelectedId(item.id)}
              onKeyDown={(e) => handleKeyDown(e, item.id)}
              aria-label={`${item.label} sticker, rotation ${item.rotation} degrees. Use arrow keys to move, brackets to rotate.`}
              aria-pressed={isSelected}
              style={{
                left: `${item.x}%`,
                top: `${item.y}%`,
              }}
              animate={{ rotate: item.rotation }}
              transition={reducedMotion ? { duration: 0 } : SPRING_PLAYFUL}
              whileDrag={reducedMotion ? undefined : { scale: 1.08, zIndex: 30 }}
              className={`absolute touch-none cursor-grab rounded-[var(--radius-md)] p-1 active:cursor-grabbing focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)] ${
                isSelected
                  ? "z-20 ring-2 ring-dashed ring-[var(--accent-cobalt)]/60"
                  : "z-10"
              }`}
            >
              <Sticker
                id={item.id}
                width={item.width}
                decorative
                interactive={false}
                className="w-[56px] sm:w-[76px]"
              />
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
