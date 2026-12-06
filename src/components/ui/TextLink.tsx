import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type TextLinkProps = ComponentProps<typeof Link> & {
  /** Trailing arrow icon. */
  arrow?: boolean;
  /** Mint text for forest sections. */
  onDark?: boolean;
};

/** Green Poppins link whose underline grows from the left on hover (transform only). */
export function TextLink({ arrow, onDark, className, children, ...rest }: TextLinkProps) {
  return (
    <Link
      {...rest}
      className={cn(
        "relative inline-flex items-center gap-2 pb-0.5 font-display text-[15px] font-medium",
        "after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:origin-left after:scale-x-0 after:bg-current",
        "after:transition-transform after:duration-350 after:ease-out-expo hover:after:scale-x-100 focus-visible:after:scale-x-100",
        onDark ? "text-mint-dark" : "text-green",
        className,
      )}
    >
      {children}
      {arrow && <ArrowRight aria-hidden className="size-4" strokeWidth={1.6} />}
    </Link>
  );
}
