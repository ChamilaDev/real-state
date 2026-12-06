"use client";

import { Heart } from "lucide-react";
import { useAnimate, useReducedMotion } from "motion/react";
import type { MouseEvent } from "react";
import { easeOutExpo } from "@/lib/motion";
import { useSavedHomes } from "@/lib/saved-homes";
import { cn } from "@/lib/utils";

type FavButtonProps = {
  slug: string;
  /** Home name for the accessible label, e.g. "14 Wattle Crescent". */
  label: string;
  /** "overlay": 40px round button on a photo. "line": outline pill reading Save / Saved. */
  variant?: "overlay" | "line";
  className?: string;
};

/** Save-home heart. Fills green and pops when saved; persists via useSavedHomes. */
export function FavButton({ slug, label, variant = "overlay", className }: FavButtonProps) {
  const { isSaved, toggle } = useSavedHomes();
  const saved = isSaved(slug);
  const [scope, animate] = useAnimate<HTMLSpanElement>();
  const reduce = useReducedMotion();

  const onClick = (e: MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggle(slug);
    // Pop only on a user's save, never when stored state loads after hydration.
    if (!saved && !reduce && scope.current) {
      animate(scope.current, { scale: [0.6, 1.08, 1] }, { duration: 0.45, ease: easeOutExpo });
    }
  };

  const heart = <Heart aria-hidden className={cn("size-[18px]", saved && "fill-current")} strokeWidth={1.6} />;

  if (variant === "line") {
    return (
      <button
        type="button"
        aria-pressed={saved}
        aria-label={`Save ${label}`}
        onClick={onClick}
        className={cn(
          "inline-flex h-[42px] cursor-pointer items-center gap-2 rounded-full border px-[18px] font-display text-[14px] font-medium transition-colors duration-250",
          saved ? "border-green text-green" : "border-line-2 text-ink hover:border-ink",
          className,
        )}
      >
        <span ref={scope} className="inline-flex">
          {heart}
        </span>
        {saved ? "Saved" : "Save"}
      </button>
    );
  }

  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={`Save ${label}`}
      onClick={onClick}
      className={cn("inline-flex size-10 cursor-pointer transition-[scale] duration-300 hover:scale-110", className)}
    >
      <span
        ref={scope}
        className={cn(
          "inline-flex size-full items-center justify-center rounded-full transition-colors duration-250",
          saved ? "bg-green text-white" : "bg-white/92 text-forest",
        )}
      >
        {heart}
      </span>
    </button>
  );
}
