"use client";

import { motion } from "motion/react";
import { easeOutExpo, viewportOnce } from "@/lib/motion";
import { cn } from "@/lib/utils";

type SalesProgressProps = { percent: number; note: string; className?: string };

/** Floating white card on the project render: floats ±10px (CSS, off under reduced motion); the bar fills on view. */
export function SalesProgress({ percent, note, className }: SalesProgressProps) {
  return (
    <div className={cn("animate-float rounded-3xl border border-line bg-white px-5 py-[18px] text-ink shadow-float", className)}>
      <p className="text-[12.5px] font-semibold tracking-[0.12em] text-ink-3 uppercase">Sales progress</p>
      <p className="num mt-1 text-[30px] leading-tight text-forest">{percent}% sold</p>
      <div
        role="progressbar"
        aria-label="Residences sold"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        className="mt-2.5 h-1.5 overflow-hidden rounded-[3px] bg-sage-2"
      >
        <motion.div
          className="h-full origin-left rounded-[3px] bg-leaf"
          style={{ width: `${percent}%` }}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={viewportOnce}
          transition={{ duration: 1.4, ease: easeOutExpo, delay: 0.6 }}
        />
      </div>
      <p className="mt-2.5 text-[12.5px] text-ink-2">{note}</p>
    </div>
  );
}
