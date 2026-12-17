"use client";

import { SplitText, type SplitTextProps } from "./SplitText";

export type CharacterRevealProps = Omit<SplitTextProps, "mode">;

export function CharacterReveal({ stagger = 0.032, ...props }: CharacterRevealProps) {
  return <SplitText mode="chars" stagger={stagger} {...props} />;
}
