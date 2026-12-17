import type { Transition, Variants } from "framer-motion";

export const SPRING_PLAYFUL: Transition = {
  type: "spring",
  stiffness: 320,
  damping: 22,
  mass: 0.8,
};

export const EASE_EDITORIAL: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const EDITORIAL_REVEAL: Variants = {
  hidden: {
    opacity: 0,
    y: 18,
  },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      delay,
      ease: EASE_EDITORIAL,
    },
  }),
};

export const STICKER_ENTRANCE: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.86,
  },
  visible: (delay = 0) => ({
    opacity: 1,
    scale: 1,
    transition: {
      ...SPRING_PLAYFUL,
      delay,
    },
  }),
};
