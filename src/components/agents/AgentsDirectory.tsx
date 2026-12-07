"use client";

import { Search, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useDeferredValue, useState } from "react";
import { Chip } from "@/components/ui/Chip";
import { Reveal } from "@/components/ui/Reveal";
import { agentTotal, agents, agentsPage } from "@/content/site-content";
import { easeOutExpo, resultItem } from "@/lib/motion";
import { useSafeVariants } from "@/lib/use-safe-variants";
import { AgentCard } from "./AgentCard";

type Filter = (typeof agentsPage.filters)[number];

const normalise = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

/** Search pill (name or suburb, live) + office/team chips, "Showing N of 42", and the agent grid. */
export function AgentsDirectory() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("All");
  const deferred = useDeferredValue(query);
  const variants = useSafeVariants(resultItem);

  const words = normalise(deferred).split(/[\s,]+/).filter(Boolean);
  const list = agents.filter((a) => {
    if (filter !== "All" && a.office !== filter && a.team !== filter) return false;
    const haystack = normalise(`${a.name} ${a.area} ${a.role}`);
    return words.every((w) => haystack.includes(w));
  });

  return (
    <>
      <div className="wrap">
        <Reveal trigger="load" delay={0.5}>
          <div
            role="search"
            className="mt-10 flex flex-col gap-3 rounded-[28px] border border-line bg-white p-2.5 shadow-lift transition-colors focus-within:border-green md:flex-row md:items-center md:rounded-full md:pl-[22px]"
          >
            <label className="flex min-w-0 flex-1 items-center gap-3 px-3 py-2 md:p-0">
              <Search aria-hidden className="size-[18px] flex-none text-ink-2" strokeWidth={1.6} />
              <span className="sr-only">{agentsPage.searchLabel}</span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={agentsPage.searchLabel}
                className="h-10 min-w-0 flex-1 bg-transparent text-[15.5px] text-ink placeholder:text-ink-2 focus-visible:outline-none [&::-webkit-search-cancel-button]:hidden"
              />
              {query && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setQuery("")}
                  className="inline-flex size-8 flex-none cursor-pointer items-center justify-center rounded-full text-ink-2 hover:bg-sage hover:text-ink"
                >
                  <X aria-hidden className="size-4" strokeWidth={1.6} />
                </button>
              )}
            </label>
            <div role="group" aria-label="Office or team" className="flex flex-wrap gap-1.5">
              {agentsPage.filters.map((f) => (
                <Chip key={f} size="sm" pressed={f === filter} onClick={() => setFilter(f)}>
                  {f}
                </Chip>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      <section aria-label="Agents" className="pt-12 pb-24 lg:pb-[110px]">
        <div className="wrap">
          <p className="mb-5 text-[14px] text-ink-3" aria-live="polite">
            Showing <span className="num font-medium text-ink">{list.length}</span> of {agentTotal}
          </p>
          <ul className="grid gap-[22px] sm:grid-cols-2 lg:grid-cols-4">
            <AnimatePresence mode="popLayout" initial>
              {list.map((agent, i) => (
                <motion.li
                  key={agent.slug}
                  layout
                  variants={variants}
                  custom={i}
                  initial="hidden"
                  animate="show"
                  exit="exit"
                  transition={{ layout: { duration: 0.5, ease: easeOutExpo } }}
                >
                  <AgentCard agent={agent} />
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
          <AnimatePresence>
            {!list.length && (
              <motion.div
                key="empty"
                className="rounded-panel bg-sage px-6 py-12 text-center"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0, transition: { duration: 0.4, ease: easeOutExpo } }}
              >
                <p className="text-h4">No agents found</p>
                <p className="mx-auto mt-2 max-w-[440px] text-[15px] text-ink-2">{agentsPage.empty}</p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setFilter("All");
                  }}
                  className="mt-5 cursor-pointer font-display text-[15px] font-medium text-green underline-offset-4 hover:underline"
                >
                  Show all agents
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </>
  );
}
