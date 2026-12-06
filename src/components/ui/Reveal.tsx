"use client";

import { motion, type Variants } from "motion/react";
import { useMemo, type ReactNode, type Ref } from "react";
import { easeOutExpo, stagger as staggerVariants, viewportOnce } from "@/lib/motion";
import { useSafeVariants } from "@/lib/use-safe-variants";

/** Rise 28px + fade over 1s; `custom` is an extra delay in seconds. */
const riseWithDelay: Variants = {
  hidden: { y: 28, opacity: 0 },
  show: (delay: number = 0) => ({ y: 0, opacity: 1, transition: { duration: 1, ease: easeOutExpo, delay } }),
};

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Seconds before this block rises. */
  delay?: number;
  /** "view" (default): once 25% is in view. "load": on mount (hero lead, search panel). */
  trigger?: "view" | "load";
  /**
   * Make this a stagger group: children wrapped in <RevealItem> rise one after another,
   * this many seconds apart (cards 0.06–0.08, stats 0.1).
   */
  stagger?: number;
  ref?: Ref<HTMLDivElement>;
};

/** Scroll reveal: rises 28px and fades in, once. Under reduced motion the content is simply shown. */
export function Reveal({ children, className, delay = 0, trigger = "view", stagger, ref }: RevealProps) {
  const group = stagger !== undefined;
  const base = useMemo(() => (stagger !== undefined ? staggerVariants(stagger, delay) : riseWithDelay), [stagger, delay]);
  const variants = useSafeVariants(base);
  return (
    <motion.div
      ref={ref}
      className={className}
      variants={variants}
      custom={group ? undefined : delay}
      initial="hidden"
      {...(trigger === "load" ? { animate: "show" } : { whileInView: "show", viewport: viewportOnce })}
    >
      {children}
    </motion.div>
  );
}

/** A child of a <Reveal stagger> group. */
export function RevealItem({ children, className }: { children: ReactNode; className?: string }) {
  const variants = useSafeVariants(riseWithDelay);
  return (
    <motion.div className={className} variants={variants}>
      {children}
    </motion.div>
  );
}
