"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { fadeIn } from "@/lib/motion";
import { useSafeVariants } from "@/lib/use-safe-variants";
import { cn } from "@/lib/utils";

type EyebrowProps = {
  children: ReactNode;
  /** Mint text for forest sections. */
  onDark?: boolean;
  /** Fade in on load (page heroes): 1s at 0.2s. */
  animate?: boolean;
  className?: string;
};

/** 12.5px uppercase label with a 22px line before it. */
export function Eyebrow({ children, onDark, animate, className }: EyebrowProps) {
  const variants = useSafeVariants(fadeIn);
  const classes = cn("eyebrow", onDark && "text-mint-dark", className);

  if (!animate) return <p className={classes}>{children}</p>;
  return (
    <motion.p className={classes} variants={variants} initial="hidden" animate="show" custom={0.2}>
      {children}
    </motion.p>
  );
}
