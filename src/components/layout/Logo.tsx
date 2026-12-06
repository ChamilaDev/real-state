import Link from "next/link";
import { cn } from "@/lib/utils";

/** 38px mark: forest rounded square, white roof line, two mint leaves. */
export function LogoMark({ onDark, className }: { onDark?: boolean; className?: string }) {
  return (
    <svg width="38" height="38" viewBox="0 0 38 38" aria-hidden className={cn("flex-none", className)}>
      <rect width="38" height="38" rx="11" className={onDark ? "fill-forest-2" : "fill-forest"} />
      <path
        d="M9 20.5 19 12l10 8.5"
        fill="none"
        className="stroke-white"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M19 28c-4-1.2-5.6-4.4-5-8 3.4.2 5.4 2.4 5 8zm0 0c4-1.2 5.6-4.4 5-8-3.4.2-5.4 2.4-5 8z" className="fill-mint-dark" />
    </svg>
  );
}

/** Logo lockup linking home. */
export function Logo({ onDark, className }: { onDark?: boolean; className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Laurel & Vale, home"
      className={cn(
        "inline-flex flex-none items-center gap-3 font-display text-[21px] font-semibold tracking-[-0.03em]",
        onDark ? "text-white" : "text-forest",
        className,
      )}
    >
      <LogoMark onDark={onDark} />
      <span aria-hidden className="max-[359px]:hidden">
        Laurel <em className={cn("font-normal not-italic", onDark ? "text-mint-dark" : "text-leaf")}>&amp;</em> Vale
      </span>
    </Link>
  );
}
