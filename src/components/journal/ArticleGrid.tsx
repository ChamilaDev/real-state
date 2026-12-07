"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Chip } from "@/components/ui/Chip";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { Tag } from "@/components/ui/Tag";
import { journalCategories, journalPage, posts } from "@/content/site-content";
import { easeOutExpo, resultItem } from "@/lib/motion";
import { useSafeVariants } from "@/lib/use-safe-variants";

type Category = (typeof journalCategories)[number];

/** Sage section: "Latest articles" with category chips; the grid re-flows with layout animations. */
export function ArticleGrid() {
  const [category, setCategory] = useState<Category>("All");
  const variants = useSafeVariants(resultItem);
  const list = posts.filter((p) => category === "All" || p.cat === category);

  return (
    <section aria-labelledby="latest-articles" className="bg-sage pt-20 pb-24 lg:pt-[90px] lg:pb-[110px]">
      <div className="wrap">
        <Reveal className="flex flex-wrap items-center justify-between gap-4">
          <SplitHeadline id="latest-articles" text={journalPage.latestTitle} className="text-d3" />
          <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
            {journalCategories.map((c) => (
              <Chip key={c} size="sm" pressed={c === category} onClick={() => setCategory(c)}>
                {c}
              </Chip>
            ))}
          </div>
        </Reveal>
        <p className="sr-only" aria-live="polite">
          {list.length} {list.length === 1 ? "article" : "articles"}
        </p>
        <Reveal className="mt-10">
          <ul className="grid gap-x-6 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout" initial={false}>
              {list.map((post, i) => (
                <motion.li
                  key={post.title}
                  layout
                  variants={variants}
                  custom={i}
                  initial="hidden"
                  animate="show"
                  exit="exit"
                  transition={{ layout: { duration: 0.5, ease: easeOutExpo } }}
                >
                  <article className="group flex flex-col gap-4">
                    <Photo tone={post.tone} src={post.src} sizes="(max-width: 768px) 100vw, 33vw" alt="" zoom className="aspect-[4/3] rounded-card">
                      <Tag className="absolute top-3.5 left-3.5">{post.cat}</Tag>
                    </Photo>
                    <p className="text-[12.5px] text-ink-3">
                      {post.date} · {post.mins} min read
                    </p>
                    <h3 className="text-h4">{post.title}</h3>
                  </article>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
