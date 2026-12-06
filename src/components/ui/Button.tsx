import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "dark" | "line" | "white" | "ghost-white";
export type ButtonSize = "default" | "sm" | "xs";

type BaseProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Round arrow badge inside the right edge; slides 3px and turns −45° on hover. */
  arrow?: boolean;
  className?: string;
  children: ReactNode;
};
type ButtonAsLink = BaseProps & Omit<ComponentProps<typeof Link>, keyof BaseProps>;
type ButtonAsButton = BaseProps & Omit<ComponentProps<"button">, keyof BaseProps> & { href?: never };
export type ButtonProps = ButtonAsLink | ButtonAsButton;

const variants: Record<ButtonVariant, string> = {
  primary: "border-transparent bg-green text-white hover:bg-forest",
  dark: "border-transparent bg-forest text-white hover:bg-green",
  line: "border-line-2 bg-transparent text-ink hover:border-ink",
  white: "border-transparent bg-white text-forest hover:bg-mint",
  "ghost-white": "border-white/28 bg-white/8 text-white hover:bg-white/16",
};

const sizes: Record<ButtonSize, string> = {
  default: "h-13 px-[26px] text-[15.5px]",
  sm: "h-[42px] px-[18px] text-[14px]",
  xs: "h-9 px-3.5 text-[13px]",
};

const badgeSizes: Record<ButtonSize, string> = {
  default: "size-[30px] -mr-3.5",
  sm: "size-[26px] -mr-2.5",
  xs: "size-[22px] -mr-2",
};

export const buttonClasses = (variant: ButtonVariant = "primary", size: ButtonSize = "default", className?: string) =>
  cn(
    "group/btn inline-flex shrink-0 cursor-pointer items-center justify-center gap-2.5 whitespace-nowrap rounded-full border font-display font-medium tracking-[-0.005em]",
    "transition-colors duration-250 disabled:cursor-not-allowed disabled:opacity-50",
    variants[variant],
    sizes[size],
    className,
  );

function Content({ children, arrow, variant = "primary", size = "default" }: BaseProps) {
  return (
    <>
      {children}
      {arrow && (
        <span
          aria-hidden
          className={cn(
            "inline-flex items-center justify-center rounded-full transition-transform duration-350 ease-out-expo",
            "group-hover/btn:translate-x-[3px] group-hover/btn:-rotate-45",
            variant === "line" || variant === "white" ? "bg-sage-2" : "bg-white/14",
            badgeSizes[size],
          )}
        >
          <ArrowRight className={size === "default" ? "size-4" : "size-3.5"} strokeWidth={1.6} />
        </span>
      )}
    </>
  );
}

const isLink = (props: ButtonProps): props is ButtonAsLink => props.href !== undefined;

/** Pill button. Pass `href` to render a Next.js Link, otherwise a <button type="button">. */
export function Button(props: ButtonProps) {
  if (isLink(props)) {
    const { variant, size, arrow, className, children, ...rest } = props;
    return (
      <Link {...rest} className={buttonClasses(variant, size, className)}>
        <Content variant={variant} size={size} arrow={arrow}>
          {children}
        </Content>
      </Link>
    );
  }
  const { variant, size, arrow, className, children, type = "button", ...rest } = props;
  return (
    <button {...rest} type={type} className={buttonClasses(variant, size, className)}>
      <Content variant={variant} size={size} arrow={arrow}>
        {children}
      </Content>
    </button>
  );
}
