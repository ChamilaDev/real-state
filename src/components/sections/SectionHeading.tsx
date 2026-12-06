import type { ReactNode } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  /** Heading id, for the section's aria-labelledby. */
  id?: string;
  eyebrow: string;
  title: string;
  accent?: string;
  tail?: string;
  onDark?: boolean;
  /** Right-hand side: a note, a link, carousel buttons. */
  aside?: ReactNode;
  className?: string;
  titleClassName?: string;
};

/** Eyebrow + d2 headline (word rise), with an optional aside aligned to the bottom. */
export function SectionHeading({ id, eyebrow, title, accent, tail, onDark, aside, className, titleClassName }: SectionHeadingProps) {
  return (
    <div className={cn("flex flex-wrap items-end justify-between gap-6", className)}>
      <Reveal>
        <Eyebrow onDark={onDark}>{eyebrow}</Eyebrow>
        <SplitHeadline
          id={id}
          text={title}
          accent={accent}
          tail={tail}
          className={cn("text-d2 mt-[18px]", onDark && "text-white", titleClassName)}
        />
      </Reveal>
      {aside && <Reveal delay={0.15}>{aside}</Reveal>}
    </div>
  );
}
