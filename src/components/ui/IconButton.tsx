import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type IconButtonVariant = "default" | "dark" | "ghost-white";

type BaseProps = {
  /** Accessible name (the icon itself is hidden from screen readers). */
  label: string;
  variant?: IconButtonVariant;
  size?: "default" | "sm";
  className?: string;
  children: ReactNode;
};
type AsLink = BaseProps & Omit<ComponentProps<typeof Link>, keyof BaseProps | "aria-label">;
type AsButton = BaseProps & Omit<ComponentProps<"button">, keyof BaseProps | "aria-label"> & { href?: never };
export type IconButtonProps = AsLink | AsButton;

const variants: Record<IconButtonVariant, string> = {
  default: "border-line-2 bg-white text-ink hover:border-ink",
  dark: "border-forest bg-forest text-white hover:border-green hover:bg-green",
  "ghost-white": "border-white/28 bg-white/8 text-white hover:bg-white/16",
};

const classes = (variant: IconButtonVariant = "default", size: "default" | "sm" = "default", className?: string) =>
  cn(
    "inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full border transition-colors duration-250",
    "disabled:cursor-not-allowed disabled:opacity-40 [&_svg]:size-[18px]",
    size === "default" ? "size-11" : "size-10",
    variants[variant],
    className,
  );

const isLink = (props: IconButtonProps): props is AsLink => props.href !== undefined;

/** 44px round icon button (40px for sm). Pass `href` to render a link. */
export function IconButton(props: IconButtonProps) {
  if (isLink(props)) {
    const { label, variant, size, className, children, ...rest } = props;
    return (
      <Link {...rest} aria-label={label} className={classes(variant, size, className)}>
        <span aria-hidden className="contents">
          {children}
        </span>
      </Link>
    );
  }
  const { label, variant, size, className, children, type = "button", ...rest } = props;
  return (
    <button {...rest} type={type} aria-label={label} className={classes(variant, size, className)}>
      <span aria-hidden className="contents">
        {children}
      </span>
    </button>
  );
}
