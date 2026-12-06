"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import { easeOutExpo } from "@/lib/motion";
import { cn } from "@/lib/utils";

const formatCount = (n: number, prefix: string, suffix: string, decimals: number) =>
  `${prefix}${n.toLocaleString("en-AU", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${suffix}`;

type CounterProps = {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  /** Seconds. */
  duration?: number;
  className?: string;
};

/**
 * Number that counts up from 0 the first time it is in view.
 * The server HTML holds the final value (for SEO and no-JS); screen readers only ever get the final value.
 */
export function Counter({ value, prefix = "", suffix = "", decimals = 0, duration = 1.6, className }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });
  const reduce = useReducedMotion();

  const final = formatCount(value, prefix, suffix, decimals);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    const fmt = (n: number) => formatCount(n, prefix, suffix, decimals);
    if (!inView) {
      el.textContent = fmt(0);
      return;
    }
    const controls = animate(0, value, { duration, ease: easeOutExpo, onUpdate: (n) => (el.textContent = fmt(n)) });
    return () => controls.stop();
  }, [inView, reduce, value, prefix, suffix, decimals, duration]);

  return (
    <span className={cn("num", className)}>
      <span className="sr-only">{final}</span>
      <span ref={ref} aria-hidden>
        {final}
      </span>
    </span>
  );
}
