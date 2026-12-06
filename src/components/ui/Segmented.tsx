"use client";

import { motion } from "motion/react";
import { useId, type ReactNode } from "react";
import { easeOutExpo } from "@/lib/motion";
import { cn } from "@/lib/utils";

export type SegmentedOption<T extends string | number> = T | { value: T; label: ReactNode };

type SegmentedProps<T extends string | number> = {
  options: readonly SegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
  /** Accessible name for the group, e.g. "Bedrooms". */
  label: string;
  /** Stretch to the container with equal-width segments (filter panel). */
  fullWidth?: boolean;
  size?: "default" | "sm";
  className?: string;
};

const normalise = <T extends string | number>(o: SegmentedOption<T>) =>
  typeof o === "object" ? o : { value: o, label: String(o) };

/** Sage-2 track with pill segments; the white active pill slides between them. */
export function Segmented<T extends string | number>({
  options,
  value,
  onChange,
  label,
  fullWidth,
  size = "default",
  className,
}: SegmentedProps<T>) {
  const pillId = useId();

  return (
    <div
      role="group"
      aria-label={label}
      className={cn("gap-1 rounded-full bg-sage-2 p-1", fullWidth ? "flex w-full" : "inline-flex", className)}
    >
      {options.map(normalise).map((o) => {
        const active = o.value === value;
        return (
          <button
            key={String(o.value)}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(o.value)}
            className={cn(
              "relative cursor-pointer whitespace-nowrap rounded-full font-display font-medium transition-colors duration-250",
              size === "default" ? "h-[38px] text-[14px]" : "h-8 text-[13px]",
              fullWidth ? "min-w-0 flex-1 px-1" : size === "default" ? "px-[18px]" : "px-3.5",
              active ? "text-ink" : "text-ink-2 hover:text-ink",
            )}
          >
            {active && (
              <motion.span
                layoutId={pillId}
                aria-hidden
                className="absolute inset-0 rounded-full bg-white shadow-seg"
                transition={{ duration: 0.45, ease: easeOutExpo }}
              />
            )}
            <span className="relative">{o.label}</span>
          </button>
        );
      })}
    </div>
  );
}
