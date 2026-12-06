"use client";

import { useReducedMotion, type TargetAndTransition, type Variants } from "motion/react";
import { useMemo } from "react";

const instant = (target: TargetAndTransition): TargetAndTransition => ({ ...target, transition: { duration: 0 } });

/**
 * Same variants, but every state is reached instantly (no delay, stagger or duration).
 * The "hidden" values stay identical, so server HTML and the first client render match;
 * the jump to "show" then makes the content simply visible.
 */
export function instantVariants(variants: Variants): Variants {
  const out: Variants = {};
  for (const [key, value] of Object.entries(variants)) {
    out[key] =
      typeof value === "function"
        ? (...args: Parameters<typeof value>) => {
            const resolved = value(...args);
            return typeof resolved === "string" ? resolved : instant(resolved);
          }
        : instant(value);
  }
  return out;
}

/** Returns the variants, or their instant version under prefers-reduced-motion. */
export function useSafeVariants(variants: Variants): Variants {
  const reduce = useReducedMotion();
  return useMemo(() => (reduce ? instantVariants(variants) : variants), [reduce, variants]);
}
