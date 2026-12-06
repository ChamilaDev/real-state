"use client";

import { motion, type Variants } from "motion/react";
import { viewportOnce, wordRise } from "@/lib/motion";
import { useSafeVariants } from "@/lib/use-safe-variants";
import { cn } from "@/lib/utils";

const container: Variants = { hidden: {}, show: {} };

type SplitHeadlineProps = {
  as?: "h1" | "h2" | "h3";
  id?: string;
  /** Main text. */
  text: string;
  /** Accent word(s) at the end, in leaf ("Homes worth staying **for.**"). */
  accent?: string;
  /** Softer continuation in ink-3 ("…sold. *Patiently, honestly…*"). */
  tail?: string;
  className?: string;
  accentClassName?: string;
  tailClassName?: string;
  /** "load" for page heroes, "view" (default) for section headings. */
  trigger?: "load" | "view";
  /** Extra delay before the first word, in seconds. */
  delay?: number;
};

type Word = { word: string; className?: string };
const split = (text: string | undefined, className?: string): Word[] =>
  text ? text.trim().split(/\s+/).map((word) => ({ word, className })) : [];

/**
 * Headline whose words rise one by one inside overflow-hidden lines (1s each, 100ms stagger).
 * Screen readers get the sentence once; the animated words are hidden from them.
 */
export function SplitHeadline({
  as: Tag = "h2",
  id,
  text,
  accent,
  tail,
  className,
  accentClassName = "text-leaf",
  tailClassName = "text-ink-3",
  trigger = "view",
  delay = 0,
}: SplitHeadlineProps) {
  const words = useSafeVariants(wordRise);
  const all = [...split(text), ...split(accent, accentClassName), ...split(tail, tailClassName)];
  const sentence = [text, accent, tail].filter(Boolean).join(" ");
  const offset = delay / 0.1;

  return (
    <Tag id={id} className={className}>
      <span className="sr-only">{sentence}</span>
      <motion.span
        aria-hidden
        className="block"
        variants={container}
        initial="hidden"
        {...(trigger === "load" ? { animate: "show" } : { whileInView: "show", viewport: viewportOnce })}
      >
        {all.map(({ word, className: wordClass }, i) => (
          <span key={i}>
            <span className="inline-block overflow-hidden pb-[0.06em] align-bottom">
              <motion.span className={cn("inline-block", wordClass)} variants={words} custom={i + offset}>
                {word}
              </motion.span>
            </span>
            {i < all.length - 1 && " "}
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}
