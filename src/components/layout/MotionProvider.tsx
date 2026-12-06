"use client";

import { MotionConfig } from "motion/react";

/** Under prefers-reduced-motion, motion skips transform and layout animations site-wide. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
