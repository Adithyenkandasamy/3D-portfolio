"use client";

import { useEffect, useRef } from "react";

interface Segment {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  width: number;
  alpha: number;
  depth: number;
}

function buildLightningSegments(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  displace: number,
  width: number,
  alpha: number,
  depth: number,
  out: Segment[]
) {
  if (displace < 7 || depth > 5) {
    out.push({ x1, y1, x2, y2, width, alpha, depth });
    return;
  }

  const midX = (x1 + x2) / 2 + (Math.random() - 0.5) * displace;
  const midY = (y1 + y2) / 2 + (Math.random() - 0.5) * (displace * 0.55);

  buildLightningSegments(x1, y1, midX, midY, displace * 0.54, width, alpha, depth + 1, out);
  buildLightningSegments(midX, midY, x2, y2, displace * 0.54, width, alpha, depth + 1, out);

  // Natural secondary branching
  if (depth <= 3 && Math.random() < 0.62) {
    const branchAngle = (Math.random() - 0.5) * 1.1;
    const len = Math.hypot(x2 - x1, y2 - y1) * (0.42 + Math.random() * 0.25);
    const baseAngle = Math.atan2(y2 - y1, x2 - x1) + branchAngle;
    const bx = midX + Math.cos(baseAngle) * len;
    const by = midY + Math.sin(baseAngle) * len;
    buildLightningSegments(
      midX,
      midY,
      bx,
      by,
      displace * 0.4,
      Math.max(0.8, width * 0.48),
      alpha * 0.68,
      depth + 2,
      out
    );
  }
}

export interface LightningStrikeProps {
  active: boolean;
  target: { x: number; y: number } | null;
}

export function LightningStrike({ active, target }: LightningStrikeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !active || !target) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    canvas.width = vw * dpr;
    canvas.height = vh * dpr;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.scale(dpr, dpr);

    // Originate from upper-right sky toward Mjolnir's exact coordinates
    const startX = Math.min(vw - 24, target.x + vw * 0.16);
    const startY = -12;

    const segments: Segment[] = [];
    buildLightningSegments(startX, startY, target.x, target.y, 130, 3.6, 1.0, 0, segments);

    // Sort main trunk vs branches by vertical progression so bolt travels diagonally downward
    const startTime = performance.now();
    const travelDuration = 160;
    const holdFadeDuration = 540;
    let rafId = 0;

    const render = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / travelDuration);
      const fade =
        elapsed <= travelDuration
          ? 1
          : Math.max(0, 1 - (elapsed - travelDuration) / holdFadeDuration);

      ctx.clearRect(0, 0, vw, vh);
      if (fade <= 0) return;

      const maxDrawY = startY + (target.y - startY) * progress;

      // Pass 1: Atmospheric blue-violet outer glow
      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.shadowColor = "rgba(110, 135, 255, 0.95)";
      ctx.shadowBlur = 22;

      for (const seg of segments) {
        if (seg.y1 > maxDrawY && seg.y2 > maxDrawY) continue;
        ctx.beginPath();
        ctx.moveTo(seg.x1, seg.y1);
        ctx.lineTo(seg.x2, seg.y2);
        ctx.strokeStyle = `rgba(125, 175, 255, ${seg.alpha * fade * 0.72})`;
        ctx.lineWidth = seg.width * 2.4;
        ctx.stroke();
      }
      ctx.restore();

      // Pass 2: Crisp bright white central core
      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.shadowColor = "rgba(255, 255, 255, 0.95)";
      ctx.shadowBlur = 8;

      for (const seg of segments) {
        if (seg.y1 > maxDrawY && seg.y2 > maxDrawY) continue;
        ctx.beginPath();
        ctx.moveTo(seg.x1, seg.y1);
        ctx.lineTo(seg.x2, seg.y2);
        ctx.strokeStyle = `rgba(255, 255, 255, ${seg.alpha * fade})`;
        ctx.lineWidth = seg.width;
        ctx.stroke();
      }
      ctx.restore();

      if (fade > 0) {
        rafId = requestAnimationFrame(render);
      }
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      ctx.clearRect(0, 0, vw, vh);
    };
  }, [active, target]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[76] h-full w-full"
    />
  );
}
