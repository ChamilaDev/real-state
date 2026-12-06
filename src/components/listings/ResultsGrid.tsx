"use client";

import { AnimatePresence, motion } from "motion/react";
import type { Listing } from "@/content/site-content";
import { easeOutExpo, resultItem } from "@/lib/motion";
import { useSafeVariants } from "@/lib/use-safe-variants";
import { PropertyCard } from "./PropertyCard";

/**
 * Two-column card grid. Cards keep their identity across filter changes (`layout`):
 * removed cards fade/scale out, the rest slide into place, new ones rise in with a 60ms stagger.
 */
export function ResultsGrid({ items }: { items: Listing[] }) {
  const variants = useSafeVariants(resultItem);
  return (
    <ul className="grid gap-6 sm:grid-cols-2">
      <AnimatePresence mode="popLayout" initial>
        {items.map((listing, i) => (
          <motion.li
            key={listing.slug}
            layout
            variants={variants}
            custom={i}
            initial="hidden"
            animate="show"
            exit="exit"
            transition={{ layout: { duration: 0.5, ease: easeOutExpo } }}
          >
            <PropertyCard listing={listing} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  );
}
