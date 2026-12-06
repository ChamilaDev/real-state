"use client";

import { X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import type { ListingTag } from "@/lib/use-listing-filters";

type ActiveFiltersProps = { tags: ListingTag[]; onClearAll: () => void };

/** Mint tags for every active filter (× removes it) + Clear all. Renders nothing when no filter is set. */
export function ActiveFilters({ tags, onClearAll }: ActiveFiltersProps) {
  if (!tags.length) return null;
  return (
    <div className="flex flex-wrap items-center gap-2 border-t border-line pt-3.5">
      <AnimatePresence initial={false} mode="popLayout">
        {tags.map((t) => (
          <motion.button
            key={t.label}
            layout
            type="button"
            onClick={t.remove}
            aria-label={`Remove filter: ${t.label}`}
            className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full bg-mint pr-2.5 pl-3.5 text-[12.5px] font-semibold text-green transition-colors hover:bg-sage-2"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.15 } }}
          >
            {t.label}
            <X aria-hidden className="size-3.5" strokeWidth={2} />
          </motion.button>
        ))}
      </AnimatePresence>
      <button type="button" onClick={onClearAll} className="ml-1.5 cursor-pointer font-display text-[14px] font-medium text-green hover:text-forest">
        Clear all
      </button>
    </div>
  );
}
