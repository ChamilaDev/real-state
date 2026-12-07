"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { IconButton } from "@/components/ui/IconButton";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { Stars } from "@/components/ui/Stars";
import { testimonials } from "@/content/site-content";
import { easeOutExpo } from "@/lib/motion";

const pad = (n: number) => String(n).padStart(2, "0");

/** Client review: photo left, quote right; prev/next cycle with a cross-fade. */
export function Testimonial() {
  const [index, setIndex] = useState(0);
  const t = testimonials[index];
  const go = (dir: 1 | -1) => setIndex((i) => (i + dir + testimonials.length) % testimonials.length);

  return (
    <section aria-labelledby="testimonial-heading" aria-roledescription="carousel" className="pb-24 lg:pb-[120px]">
      <h2 id="testimonial-heading" className="sr-only">
        What our clients say
      </h2>
      <div className="wrap mt-24 grid items-center gap-12 lg:mt-[110px] lg:grid-cols-[1fr_1.1fr] lg:gap-[72px]">
        <Reveal className="relative h-[360px] overflow-hidden rounded-panel md:h-[460px] lg:h-[520px]">
          <AnimatePresence initial={false}>
            <motion.div
              key={index}
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { duration: 0.6, ease: easeOutExpo } }}
              exit={{ opacity: 0, transition: { duration: 0.6 } }}
            >
              <Photo tone={t.tone} caption={t.photo} src={t.src} className="h-full" />
            </motion.div>
          </AnimatePresence>
        </Reveal>

        <Reveal delay={0.15}>
          <Stars />
          <div aria-live="polite" className="min-h-[300px] md:min-h-[260px]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.figure
                key={index}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0, transition: { duration: 0.5, ease: easeOutExpo } }}
                exit={{ opacity: 0, y: -8, transition: { duration: 0.25 } }}
              >
                <blockquote className="mt-6 font-display text-[clamp(22px,2.2vw,30px)] leading-[1.35] tracking-[-0.02em] text-forest">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-3.5">
                  <span
                    aria-hidden
                    className="inline-flex size-11 flex-none items-center justify-center rounded-full bg-mint font-display text-[15px] font-semibold text-forest"
                  >
                    {t.initials}
                  </span>
                  <span>
                    <span className="block font-medium text-ink">{t.name}</span>
                    <span className="block text-[14px] text-ink-3">{t.meta}</span>
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>
          <div className="mt-9 flex items-center gap-2.5">
            <IconButton label="Previous review" onClick={() => go(-1)}>
              <ArrowLeft strokeWidth={1.6} />
            </IconButton>
            <IconButton label="Next review" onClick={() => go(1)}>
              <ArrowRight strokeWidth={1.6} />
            </IconButton>
            <span className="num ml-2 text-[14px] text-ink-3">
              {pad(index + 1)} / {pad(testimonials.length)}
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
