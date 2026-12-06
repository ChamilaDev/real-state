// Laurel & Vale shared motion. Copy to src/lib/motion.ts. Uses the `motion` package (import from "motion/react").
// Components must check useReducedMotion() and render static content when it returns true.
import type { Transition, Variants } from "motion/react";

export const easeOutExpo: [number, number, number, number] = [0.2, 0.8, 0.2, 1];
export const easeReveal: [number, number, number, number] = [0.7, 0, 0.2, 1];

/** Headline words: each sits in an overflow-hidden span and rises from 40% below. */
export const wordRise: Variants = {
  hidden: { y: "40%", opacity: 0 },
  show: (i: number = 0) => ({ y: "0%", opacity: 1, transition: { duration: 1, ease: easeOutExpo, delay: 0.1 + 0.1 * i } }),
};

/** Scroll reveal for blocks and cards (whileInView, viewportOnce). */
export const rise: Variants = {
  hidden: { y: 28, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 1, ease: easeOutExpo } },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: (delay: number = 0.2) => ({ opacity: 1, transition: { duration: 1, ease: easeOutExpo, delay } }),
};

/** Parent that staggers children (grids, stat rows). */
export const stagger = (step = 0.07, delayChildren = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: step, delayChildren } },
});

/** Photo reveal: clip-path from the top down. */
export const clipReveal: Variants = {
  hidden: { clipPath: "inset(0% 0% 100% 0%)" },
  show: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 1.4, ease: easeReveal } },
};

/** Ken Burns for the home hero photo. */
export const kenBurns = { initial: { scale: 1.12 }, animate: { scale: 1 }, transition: { duration: 18, ease: "easeOut" } as Transition };

/** Card hover lift; pair with the photo zoom below. */
export const cardHover = { y: -6, transition: { duration: 0.45, ease: easeOutExpo } as Transition };
export const photoZoom = { scale: 1.06, transition: { duration: 1.4, ease: easeOutExpo } as Transition };

/** Heart pop when a home is saved. */
export const heartPop: Variants = {
  off: { scale: 1 },
  on: { scale: [0.6, 1.08, 1], transition: { duration: 0.45, ease: easeOutExpo } },
};

/** Results grid items (use with layout + AnimatePresence mode="popLayout"). */
export const resultItem: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOutExpo, delay: i * 0.06 } }),
  exit: { opacity: 0, scale: 0.96, transition: { duration: 0.25 } },
};

export const floatLoop = { animate: { y: [0, -10, 0] }, transition: { duration: 6, ease: "easeInOut", repeat: Infinity } as Transition };

export const pageEnter: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOutExpo } },
};

export const viewportOnce = { once: true, amount: 0.25 } as const;
