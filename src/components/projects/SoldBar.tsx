"use client";

import { motion } from "motion/react";
import { easeOutExpo, viewportOnce } from "@/lib/motion";
import { cn } from "@/lib/utils";

type SoldBarProps = { percent: number; label: string; onDark?: boolean; className?: string };

/** Thin progress bar that fills (scaleX) the first time it is in view; MotionConfig makes it instant under reduced motion. */
export function SoldBar({ percent, label, onDark, className }: SoldBarProps) {
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuenow={percent}
      aria-valuemin={0}
      aria-valuemax={100}
      className={cn("overflow-hidden rounded-[3px]", onDark ? "h-1.5 bg-white/12" : "h-[5px] bg-sage-2", className)}
    >
      <motion.div
        className={cn("h-full origin-left rounded-[3px]", onDark ? "bg-mint-dark" : "bg-leaf")}
        style={{ width: `${percent}%` }}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={viewportOnce}
        transition={{ duration: 1.2, ease: easeOutExpo, delay: 0.2 }}
      />
    </div>
  );
}
