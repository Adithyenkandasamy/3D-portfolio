"use client";

import { SplitText, type BaseTextRevealProps } from "./SplitText";

export interface LineRevealProps extends BaseTextRevealProps {
  lines: string | string[];
  as?: "span" | "p" | "h1" | "h2" | "h3" | "div";
  itemClassName?: string;
}

export function LineReveal({
  lines,
  stagger = 0.09,
  duration = 0.6,
  ...props
}: LineRevealProps) {
  const joined = Array.isArray(lines) ? lines.join("\n") : lines;
  return <SplitText mode="lines" text={joined} stagger={stagger} duration={duration} {...props} />;
}
