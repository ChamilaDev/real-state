"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useMemo } from "react";
import { listings, type Listing, type Mode } from "@/content/site-content";
import { activeTags, applyFilters, defaultFilters, parseFilters, toSearchParams, type Filters } from "@/lib/listing-filters";
import { useSavedHomes } from "@/lib/saved-homes";

/** URL state beyond the filters: free-text suburb search, saved-homes view and grid/map view. */
export type ListingExtras = { suburb: string; saved: boolean; view: "grid" | "map" };
export type ListingTag = { label: string; remove: () => void };

/** Query string for filters + extras: toSearchParams(filters), then suburb, saved, view. */
export function buildQuery(filters: Filters, extras: ListingExtras) {
  const params = new URLSearchParams(toSearchParams(filters));
  if (extras.suburb.trim()) params.set("suburb", extras.suburb.trim());
  if (extras.saved) params.set("saved", "1");
  if (extras.view === "map") params.set("view", "map");
  return params.toString();
}

const matchesSuburb = (h: Listing, q: string) => {
  const query = q.trim().toLowerCase();
  return !query || h.suburb.toLowerCase().includes(query) || h.address.toLowerCase().includes(query);
};

/**
 * All listings state lives in the URL. Every part of the page (switch, search pill, results)
 * calls this hook and reads the same search params; changes go through router.replace.
 */
export function useListingFilters(mode: Mode) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const { saved: savedSlugs } = useSavedHomes();

  const filters = useMemo(() => parseFilters(mode, new URLSearchParams(searchParams.toString())), [mode, searchParams]);
  const extras: ListingExtras = useMemo(
    () => ({
      suburb: searchParams.get("suburb") ?? "",
      saved: searchParams.get("saved") === "1",
      view: searchParams.get("view") === "map" ? "map" : "grid",
    }),
    [searchParams],
  );

  const update = useCallback(
    (next: Filters = filters, nextExtras: Partial<ListingExtras> = {}) => {
      const query = buildQuery(next, { ...extras, ...nextExtras });
      router.replace(query ? `?${query}` : pathname, { scroll: false });
    },
    [filters, extras, router, pathname],
  );

  /** Reset every filter; keep the sort order and the grid/map view. */
  const clearAll = useCallback(
    () => update({ ...defaultFilters(mode), sort: filters.sort }, { suburb: "", saved: false }),
    [update, mode, filters.sort],
  );

  const results = useMemo(
    () => applyFilters(listings, filters).filter((h) => matchesSuburb(h, extras.suburb) && (!extras.saved || savedSlugs.includes(h.slug))),
    [filters, extras.suburb, extras.saved, savedSlugs],
  );

  /** Saved homes in the other mode, so the saved view can point to them. */
  const savedElsewhere = useMemo(
    () => (extras.saved ? listings.filter((h) => h.mode !== mode && savedSlugs.includes(h.slug)).length : 0),
    [extras.saved, mode, savedSlugs],
  );

  const tags: ListingTag[] = useMemo(() => {
    const out: ListingTag[] = [];
    if (extras.saved) out.push({ label: "Saved homes", remove: () => update(filters, { saved: false }) });
    if (extras.suburb.trim()) out.push({ label: extras.suburb.trim(), remove: () => update(filters, { suburb: "" }) });
    activeTags(filters).forEach((t) => out.push({ label: t.label, remove: () => update(t.without) }));
    return out;
  }, [extras.saved, extras.suburb, filters, update]);

  return { filters, extras, update, clearAll, results, tags, savedElsewhere, savedCount: savedSlugs.length };
}
