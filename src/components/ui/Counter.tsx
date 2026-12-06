"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import { easeOutExpo } from "@/lib/motion";
import { cn } from "@/lib/utils";

const formatNumber = (n: number, decimals: number) =>
  n.toLocaleString("en-AU", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

type CounterProps = {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  /** Seconds. */
  duration?: number;
  className?: string;
  /** Classes for the suffix, e.g. leaf colour or a smaller size. */
  suffixClassName?: string;
};

/**
 * Number that counts up from 0 the first time it is in view.
 * The server HTML holds the final value (for SEO and no-JS); screen readers only ever get the final value.
 */
export function Counter({ value, prefix = "", suffix = "", decimals = 0, duration = 1.6, className, suffixClassName }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });
  const reduce = useReducedMotion();

  const final = formatNumber(value, decimals);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    const fmt = (n: number) => formatNumber(n, decimals);
    if (!inView) {
      el.textContent = fmt(0);
      return;
    }
    const controls = animate(0, value, { duration, ease: easeOutExpo, onUpdate: (n) => (el.textContent = fmt(n)) });
    return () => controls.stop();
  }, [inView, reduce, value, decimals, duration]);

  return (
    <span className={cn("num", className)}>
      <span className="sr-only">{`${prefix}${final}${suffix}`}</span>
      <span aria-hidden>
        {prefix}
        <span ref={ref}>{final}</span>
        {suffix && <span className={suffixClassName}>{suffix}</span>}
      </span>
    </span>
  );
}
