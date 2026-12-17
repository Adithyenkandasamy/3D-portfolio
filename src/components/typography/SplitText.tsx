"use client";

import { motion } from "framer-motion";
import { EASE_EDITORIAL } from "@/lib/motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export type RevealDirection = "up" | "down" | "left" | "right";
export type SplitMode = "chars" | "words" | "lines";

export interface BaseTextRevealProps {
  delay?: number;
  duration?: number;
  stagger?: number;
  direction?: RevealDirection;
  once?: boolean;
  trigger?: "mount" | "inView";
  className?: string;
}

export interface SplitTextProps extends BaseTextRevealProps {
  text: string;
  mode?: SplitMode;
  as?: "span" | "p" | "h1" | "h2" | "h3" | "div";
  itemClassName?: string;
}

export function getDirectionalOffset(direction: RevealDirection): {
  x: string | number;
  y: string | number;
} {
  switch (direction) {
    case "up":
      return { x: 0, y: "105%" };
    case "down":
      return { x: 0, y: "-105%" };
    case "left":
      return { x: "105%", y: 0 };
    case "right":
      return { x: "-105%", y: 0 };
  }
}

export function SplitText({
  text,
  mode = "words",
  as: Tag = "span",
  delay = 0,
  duration = 0.55,
  stagger = 0.04,
  direction = "up",
  once = true,
  trigger = "inView",
  className = "",
  itemClassName = "",
}: SplitTextProps) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <Tag className={className}>{text}</Tag>;
  }

  const tokens =
    mode === "chars"
      ? Array.from(text)
      : mode === "lines"
        ? text.split("\n")
        : text.split(" ");

  const offset = getDirectionalOffset(direction);

  return (
    <Tag className={className} aria-label={text}>
      {tokens.map((token, index) => {
        const isSpace = token === " ";
        const suffix = mode === "words" && index < tokens.length - 1 ? "\u00A0" : "";
        const displayToken = isSpace ? "\u00A0" : `${token}${suffix}`;

        return (
          <span
            key={`${index}-${token}`}
            aria-hidden="true"
            className={`inline-block overflow-hidden py-[0.06em] -my-[0.06em] align-top ${
              mode === "lines" ? "block" : ""
            }`}
          >
            <motion.span
              className={`inline-block will-change-transform ${itemClassName}`}
              initial={{ x: offset.x, y: offset.y, opacity: 0 }}
              animate={
                trigger === "mount" ? { x: 0, y: 0, opacity: 1 } : undefined
              }
              whileInView={
                trigger === "inView" ? { x: 0, y: 0, opacity: 1 } : undefined
              }
              viewport={trigger === "inView" ? { once, amount: 0.2 } : undefined}
              transition={{
                duration,
                delay: delay + index * stagger,
                ease: EASE_EDITORIAL,
              }}
            >
              {displayToken}
            </motion.span>
          </span>
        );
      })}
    </Tag>
  );
}
