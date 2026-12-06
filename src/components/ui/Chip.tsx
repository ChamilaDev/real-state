import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type ChipProps = ComponentProps<"button"> & {
  /** Toggle state. Sets aria-pressed; leave undefined for a plain action chip. */
  pressed?: boolean;
  size?: "default" | "sm";
};

/** Pill chip: white with a line-2 border; pressed = forest fill, white text. */
export function Chip({ pressed, size = "default", className, type = "button", children, ...rest }: ChipProps) {
  return (
    <button
      {...rest}
      type={type}
      aria-pressed={pressed}
      className={cn(
        "inline-flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border font-medium transition-colors duration-200",
        "disabled:cursor-not-allowed disabled:opacity-50 [&_svg]:size-4",
        size === "default" ? "h-10 px-4 text-[14px]" : "h-[34px] px-[13px] text-[13.5px]",
        pressed ? "border-forest bg-forest text-white" : "border-line-2 bg-white text-ink hover:border-ink",
        className,
      )}
    >
      {children}
    </button>
  );
}
