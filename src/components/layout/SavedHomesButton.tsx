"use client";

import { Heart } from "lucide-react";
import Link from "next/link";
import { useSavedHomes } from "@/lib/saved-homes";
import { cn } from "@/lib/utils";

/** Saved homes are shown on the listings page (`?saved=1`). */
export const SAVED_HREF = "/buy?saved=1";

/** 44px heart link with the saved-homes count as a badge. */
export function SavedHomesButton({ onDark }: { onDark?: boolean }) {
  const { count } = useSavedHomes();
  return (
    <Link
      href={SAVED_HREF}
      aria-label={count ? `Saved homes (${count})` : "Saved homes"}
      className={cn(
        "relative inline-flex size-11 flex-none items-center justify-center rounded-full border transition-colors duration-250",
        onDark ? "border-white/28 bg-white/8 text-white hover:bg-white/16" : "border-line-2 bg-white text-ink hover:border-ink",
      )}
    >
      <Heart aria-hidden className={cn("size-[18px]", count > 0 && "fill-current")} strokeWidth={1.6} />
      {count > 0 && (
        <span
          aria-hidden
          className={cn(
            "num absolute -top-1 -right-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-semibold",
            onDark ? "bg-mint-dark text-forest ring-2 ring-forest" : "bg-green text-white ring-2 ring-white",
          )}
        >
          {count}
        </span>
      )}
    </Link>
  );
}
