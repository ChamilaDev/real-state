"use client";

import { ChevronLeft, ChevronRight, SlidersHorizontal } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Segmented } from "@/components/ui/Segmented";
import { Sheet } from "@/components/ui/Sheet";
import { TextLink } from "@/components/ui/TextLink";
import { listingsPage, type Mode } from "@/content/site-content";
import { rememberResults } from "@/lib/last-results";
import { buildQuery, useListingFilters } from "@/lib/use-listing-filters";
import { cn } from "@/lib/utils";
import { ActiveFilters } from "./ActiveFilters";
import { EmptyResults } from "./EmptyResults";
import { FilterPanel } from "./FilterPanel";
import { ListingMap } from "./ListingMap";
import { ResultsGrid } from "./ResultsGrid";
import { SortBar } from "./SortBar";

const VIEWS = [
  { value: "grid" as const, label: "Grid" },
  { value: "map" as const, label: "Map" },
];

/** Visual only: the sample data fits on one page. */
function Pagination() {
  const pageButton = "inline-flex size-11 items-center justify-center rounded-full border font-display text-[14px] font-medium";
  return (
    <nav aria-label="Pagination" className="mt-4 flex items-center justify-center gap-2">
      <span aria-hidden className={cn(pageButton, "border-line-2 text-ink-3")}>
        <ChevronLeft className="size-[18px]" strokeWidth={1.6} />
      </span>
      <span aria-current="page" className={cn(pageButton, "border-forest bg-forest text-white")}>
        1
      </span>
      {[2, 3].map((n) => (
        <span key={n} aria-hidden className={cn(pageButton, "border-line-2 bg-white text-ink")}>
          {n}
        </span>
      ))}
      <span aria-hidden className="px-1.5 text-ink-3">
        …
      </span>
      <span aria-hidden className={cn(pageButton, "border-line-2 bg-white text-ink")}>
        {listingsPage.pages}
      </span>
      <span aria-hidden className={cn(pageButton, "border-line-2 bg-white text-ink")}>
        <ChevronRight className="size-[18px]" strokeWidth={1.6} />
      </span>
    </nav>
  );
}

/** Filter panel (or mobile Sheet) + results column: count, view toggle, sort, active tags, grid or map. */
export function ListingsResults({ mode }: { mode: Mode }) {
  const { filters, extras, update, clearAll, results, tags, savedElsewhere } = useListingFilters(mode);
  const query = buildQuery(filters, extras);
  useEffect(() => rememberResults(mode, query ? `?${query}` : ""), [mode, query]);
  const [sheetOpen, setSheetOpen] = useState(false);
  const closeSheet = useCallback(() => setSheetOpen(false), []);
  const count = results.length;
  const noun = count === 1 ? "home" : "homes";

  const panel = (header: boolean) => <FilterPanel filters={filters} onChange={(f) => update(f)} onClearAll={clearAll} header={header} />;

  return (
    <div className="wrap grid items-start gap-10 lg:grid-cols-[300px_minmax(0,1fr)]">
      <aside aria-label="Filters" className="hidden rounded-3xl border border-line bg-white px-6 py-[26px] lg:block">
        {panel(true)}
      </aside>

      <div className="flex min-w-0 flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-h4 font-display font-medium" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={count}
                className="num inline-block text-green"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { duration: 0.25 } }}
                exit={{ opacity: 0, transition: { duration: 0.15 } }}
              >
                {count}
              </motion.span>
            </AnimatePresence>{" "}
            {noun} found
          </p>
          <div className="flex items-center gap-2.5">
            <Button variant="line" size="sm" className="lg:hidden" onClick={() => setSheetOpen(true)} aria-haspopup="dialog">
              <SlidersHorizontal aria-hidden className="size-4" strokeWidth={1.6} />
              Filters{tags.length ? ` · ${tags.length}` : ""}
            </Button>
            <Segmented label="View" options={VIEWS} value={extras.view} onChange={(view) => update(filters, { view })} />
          </div>
        </div>

        <SortBar value={filters.sort} onChange={(sort) => update({ ...filters, sort })} />
        <ActiveFilters tags={tags} onClearAll={clearAll} />

        {savedElsewhere > 0 && (
          <p className="text-[14px] text-ink-2">
            You also have {savedElsewhere} saved {savedElsewhere === 1 ? "home" : "homes"} {mode === "buy" ? "for rent" : "for sale"}.{" "}
            <TextLink href={`/${mode === "buy" ? "rent" : "buy"}?${buildQuery({ ...filters, mode: mode === "buy" ? "rent" : "buy", price: "Any" }, extras)}`} className="text-[14px]">
              Show {savedElsewhere === 1 ? "it" : "them"}
            </TextLink>
          </p>
        )}

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={count === 0 ? "empty" : extras.view}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.3 } }}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
          >
            {count === 0 ? (
              <EmptyResults onClearAll={clearAll} />
            ) : extras.view === "map" ? (
              <ListingMap items={results} city={filters.city} />
            ) : (
              <ResultsGrid items={results} />
            )}
          </motion.div>
        </AnimatePresence>

        {count > 0 && <Pagination />}
      </div>

      <Sheet
        open={sheetOpen}
        onClose={closeSheet}
        title="Filters"
        closeAtMinWidth={1024}
        footer={
          <div className="flex items-center gap-3">
            <button type="button" onClick={clearAll} className="cursor-pointer px-2 font-display text-[14px] font-medium text-green">
              Clear all
            </button>
            <Button className="flex-1" onClick={closeSheet}>
              Show {count} {noun}
            </Button>
          </div>
        }
      >
        {panel(false)}
      </Sheet>
    </div>
  );
}

/** Same footprint while search params load. */
export function ListingsResultsFallback() {
  return (
    <div aria-hidden className="wrap grid items-start gap-10 lg:grid-cols-[300px_minmax(0,1fr)]">
      <div className="hidden h-[1040px] rounded-3xl border border-line bg-white lg:block" />
      <div className="flex flex-col gap-6">
        <div className="h-[42px] w-60 rounded-full bg-sage" />
        <div className="h-[34px] w-full max-w-[520px] rounded-full bg-sage" />
        <div className="grid gap-6 sm:grid-cols-2">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-[440px] rounded-card bg-sage" />
          ))}
        </div>
      </div>
    </div>
  );
}
