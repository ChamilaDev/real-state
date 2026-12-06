import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

type StarsProps = { rating?: number; max?: number; className?: string };

/** Brass star rating. */
export function Stars({ rating = 5, max = 5, className }: StarsProps) {
  return (
    <span role="img" aria-label={`Rated ${rating} out of ${max}`} className={cn("inline-flex gap-0.5", className)}>
      {Array.from({ length: max }, (_, i) => (
        <Star
          key={i}
          aria-hidden
          className={cn("size-[15px] fill-current stroke-none", i < Math.round(rating) ? "text-brass" : "text-line-2")}
        />
      ))}
    </span>
  );
}
