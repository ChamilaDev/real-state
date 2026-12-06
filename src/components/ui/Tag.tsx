import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export type TagVariant = "white" | "green" | "mint" | "brass" | "dark";

const variants: Record<TagVariant, string> = {
  white: "bg-white text-forest",
  green: "bg-green text-white", // For sale / For rent
  mint: "bg-mint text-green",
  brass: "bg-brass-soft text-brass-ink", // Coming soon, Listed 2 days ago
  dark: "bg-forest/82 text-white", // on photos
};

type TagProps = ComponentProps<"span"> & { variant?: TagVariant };

/** 28px pill label. */
export function Tag({ variant = "white", className, children, ...rest }: TagProps) {
  return (
    <span
      {...rest}
      className={cn(
        "inline-flex h-7 items-center gap-1.5 whitespace-nowrap rounded-full px-3 text-[12.5px] font-semibold tracking-[0.01em] [&_svg]:size-3.5",
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
