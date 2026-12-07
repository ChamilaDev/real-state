"use client";

import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { easeOutExpo } from "@/lib/motion";
import { cn } from "@/lib/utils";

type DescriptionProps = { headline: string; paragraphs: string[] };

/** Headline + the first paragraph; "Read full description" reveals the rest. */
export function Description({ headline, paragraphs }: DescriptionProps) {
  const [open, setOpen] = useState(false);
  const moreId = useId();
  const [first, ...rest] = paragraphs;

  return (
    <Reveal>
      <h2 className="text-d3">{headline}</h2>
      <div className="mt-5 text-[17px] leading-[1.75] text-ink-2">
        <p>{first}</p>
        <AnimatePresence initial={false} mode="popLayout">
          {open && (
            <motion.div
              id={moreId}
              key="more"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.5, ease: easeOutExpo } }}
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
            >
              {rest.map((p) => (
                <p key={p} className="pt-4">
                  {p}
                </p>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      {rest.length > 0 && (
        <button
          type="button"
          aria-expanded={open}
          aria-controls={open ? moreId : undefined}
          onClick={() => setOpen((o) => !o)}
          className="group mt-4 inline-flex cursor-pointer items-center gap-2 font-display text-[15px] font-medium text-green"
        >
          <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0_1.5px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-350 group-hover:bg-[length:100%_1.5px]">
            {open ? "Show less" : "Read full description"}
          </span>
          <ChevronDown aria-hidden className={cn("size-4 transition-transform duration-350", open && "rotate-180")} strokeWidth={1.6} />
        </button>
      )}
    </Reveal>
  );
}
