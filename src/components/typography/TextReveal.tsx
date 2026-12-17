"use client";

import { motion } from "framer-motion";
import { EASE_EDITORIAL } from "@/lib/motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { getDirectionalOffset, type BaseTextRevealProps } from "./SplitText";

export interface TextRevealProps extends BaseTextRevealProps {
  children: React.ReactNode;
  inline?: boolean;
}

export function TextReveal({
  children,
  delay = 0,
  duration = 0.55,
  direction = "up",
  once = true,
  trigger = "inView",
  inline = false,
  className = "",
}: TextRevealProps) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <span className={`${inline ? "inline-block" : "block"} ${className}`}>{children}</span>;
  }

  const offset = getDirectionalOffset(direction);

  return (
    <span
      className={`overflow-hidden py-[0.06em] -my-[0.06em] ${inline ? "inline-block align-top" : "block"} ${className}`}
    >
      <motion.span
        className="block will-change-transform"
        initial={{ x: offset.x, y: offset.y, opacity: 0 }}
        animate={trigger === "mount" ? { x: 0, y: 0, opacity: 1 } : undefined}
        whileInView={trigger === "inView" ? { x: 0, y: 0, opacity: 1 } : undefined}
        viewport={trigger === "inView" ? { once, amount: 0.2 } : undefined}
        transition={{
          duration,
          delay,
          ease: EASE_EDITORIAL,
        }}
      >
        {children}
      </motion.span>
    </span>
  );
}
