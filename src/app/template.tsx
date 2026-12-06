"use client";

import { motion } from "motion/react";
import { pageEnter } from "@/lib/motion";
import { useSafeVariants } from "@/lib/use-safe-variants";

/** Re-mounts on every navigation: content fades and rises 24px. */
export default function Template({ children }: { children: React.ReactNode }) {
  const variants = useSafeVariants(pageEnter);
  return (
    <motion.div id="content" tabIndex={-1} className="outline-none" variants={variants} initial="hidden" animate="show">
      {children}
    </motion.div>
  );
}
