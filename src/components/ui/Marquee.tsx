import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type MarqueeProps = {
  /** One copy of the items. It is rendered twice; make one copy at least as wide as the container. */
  children: ReactNode;
  /** Seconds per loop (default 40). */
  duration?: number;
  className?: string;
  /** Classes for each track (gap, item alignment). */
  trackClassName?: string;
};

/** CSS translateX loop with faded edges; pauses on hover. Static under reduced motion. */
export function Marquee({ children, duration, className, trackClassName }: MarqueeProps) {
  return (
    <div className={cn("group/mq edge-fade flex overflow-hidden", className)}>
      {[0, 1].map((copy) => (
        <div
          key={copy}
          aria-hidden={copy === 1 || undefined}
          className={cn(
            "flex flex-none animate-marquee items-center gap-14 pr-14 group-hover/mq:[animation-play-state:paused]",
            trackClassName,
          )}
          style={duration ? { animationDuration: `${duration}s` } : undefined}
        >
          {children}
        </div>
      ))}
    </div>
  );
}
