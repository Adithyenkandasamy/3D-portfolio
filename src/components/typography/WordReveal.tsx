"use client";

import { SplitText, type SplitTextProps } from "./SplitText";

export type WordRevealProps = Omit<SplitTextProps, "mode">;

export function WordReveal({ stagger = 0.045, ...props }: WordRevealProps) {
  return <SplitText mode="words" stagger={stagger} {...props} />;
}
