"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { Chip } from "@/components/ui/Chip";
import { Reveal } from "@/components/ui/Reveal";
import { projects, projectsPage } from "@/content/site-content";
import { easeOutExpo, resultItem } from "@/lib/motion";
import { useSafeVariants } from "@/lib/use-safe-variants";
import { ProjectCard } from "./ProjectCard";

type Filter = (typeof projectsPage.filters)[number];

/** "Selling now" also includes final releases. */
const matches = (filter: Filter, p: (typeof projects)[number]) =>
  filter === "All" || p.city === filter || p.status === filter || (filter === "Selling now" && p.status === "Final release");

/** Sage section: heading with filter chips, then the project cards (layout + AnimatePresence on filter change). */
export function ProjectsBrowser() {
  const [filter, setFilter] = useState<Filter>("All");
  const variants = useSafeVariants(resultItem);
  const list = projects.filter((p) => matches(filter, p));

  return (
    <section aria-labelledby="all-developments" className="bg-sage py-24 lg:pt-[100px] lg:pb-[110px]">
      <div className="wrap">
        <SectionHeading
          id="all-developments"
          eyebrow={projectsPage.listEyebrow}
          title={projectsPage.listTitle}
          aside={
            <div role="group" aria-label="Filter developments" className="flex flex-wrap gap-2">
              {projectsPage.filters.map((f) => (
                <Chip key={f} pressed={f === filter} onClick={() => setFilter(f)}>
                  {f}
                </Chip>
              ))}
            </div>
          }
        />
        <p className="sr-only" aria-live="polite">
          {list.length} {list.length === 1 ? "development" : "developments"} shown
        </p>
        <Reveal className="mt-11">
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout" initial={false}>
              {list.map((p, i) => (
                <motion.li
                  key={p.name}
                  layout
                  variants={variants}
                  custom={i}
                  initial="hidden"
                  animate="show"
                  exit="exit"
                  transition={{ layout: { duration: 0.5, ease: easeOutExpo } }}
                >
                  <ProjectCard project={p} />
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        </Reveal>
        {!list.length && <p className="mt-6 text-ink-2">{projectsPage.empty}</p>}
      </div>
    </section>
  );
}
