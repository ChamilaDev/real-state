"use client";

import { Plus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { faqs } from "@/content/site-content";
import { easeOutExpo } from "@/lib/motion";
import { cn } from "@/lib/utils";

/** One answer open at a time (the first to start). The + turns 45° and fills forest; answers fade and grow. */
export function FaqAccordion() {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <div className="border-t border-line">
      {faqs.map(([question, answer], i) => {
        const isOpen = open === i;
        const buttonId = `${baseId}-q${i}`;
        const panelId = `${baseId}-a${i}`;
        return (
          <div key={question} className="border-b border-line">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full cursor-pointer items-center justify-between gap-5 py-6 text-left font-display text-[17px] font-medium tracking-[-0.015em] text-ink sm:text-[19px]"
              >
                {question}
                <span
                  aria-hidden
                  className={cn(
                    "inline-flex size-10 flex-none items-center justify-center rounded-full border transition-[rotate,background-color,color,border-color] duration-350",
                    isOpen ? "rotate-45 border-forest bg-forest text-white" : "border-line-2 text-ink",
                  )}
                >
                  <Plus className="size-[18px]" strokeWidth={1.6} />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="answer"
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className="overflow-hidden"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1, transition: { height: { duration: 0.4, ease: easeOutExpo }, opacity: { duration: 0.35, delay: 0.08 } } }}
                  exit={{ height: 0, opacity: 0, transition: { height: { duration: 0.3, ease: easeOutExpo }, opacity: { duration: 0.15 } } }}
                >
                  <p className="pr-0 pb-[26px] text-[16.5px] leading-[1.7] text-ink-2 sm:pr-16">{answer}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
