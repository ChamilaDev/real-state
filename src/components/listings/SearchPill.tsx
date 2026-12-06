"use client";

import { Heart, MapPin } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { useToast } from "@/components/ui/Toast";
import { listingsPage, type City, type Mode } from "@/content/site-content";
import { useListingFilters } from "@/lib/use-listing-filters";
import { cn } from "@/lib/utils";

const CITIES: (City | "All")[] = ["All", "Sydney", "Melbourne"];

const pillClass = "flex flex-wrap items-center gap-2.5 rounded-[28px] border border-line bg-white p-2.5 pl-[22px] lg:rounded-full";

/** White pill: suburb search, city chips, Saved homes (n), Save this search (toast). */
export function SearchPill({ mode }: { mode: Mode }) {
  const { filters, extras, update, tags, savedCount } = useListingFilters(mode);
  const { show, toast } = useToast();

  // Type freely; the URL follows 300ms after the last keystroke.
  const [text, setText] = useState(extras.suburb);
  const [pushed, setPushed] = useState(extras.suburb);
  const [lastUrlValue, setLastUrlValue] = useState(extras.suburb);
  if (extras.suburb !== lastUrlValue) {
    setLastUrlValue(extras.suburb);
    // Only adopt URL changes made elsewhere (tag removed, Clear all), never the echo of our own push.
    if (extras.suburb !== pushed) setText(extras.suburb);
  }
  const latestUpdate = useRef(update);
  useEffect(() => {
    latestUpdate.current = update;
  });
  const pending = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(pending.current), []);
  const onType = (value: string) => {
    setText(value);
    window.clearTimeout(pending.current);
    pending.current = window.setTimeout(() => {
      setPushed(value);
      latestUpdate.current(undefined, { suburb: value });
    }, 300);
  };

  const saveSearch = () => {
    const summary = tags.map((t) => t.label).join(" · ");
    show(summary ? `Search saved: ${summary}` : `Search saved: all ${mode === "buy" ? "homes for sale" : "rentals"}`);
  };

  return (
    <div className={cn(pillClass, "mt-7")}>
      <label className="flex min-w-[200px] flex-1 items-center gap-2.5">
        <MapPin aria-hidden className="size-[18px] flex-none text-ink-2" strokeWidth={1.6} />
        <span className="sr-only">{listingsPage.searchPlaceholder}</span>
        <input
          type="search"
          value={text}
          onChange={(e) => onType(e.target.value)}
          placeholder={listingsPage.searchPlaceholder}
          className="h-[42px] min-w-0 flex-1 bg-transparent text-[15.5px] text-ink placeholder:text-ink-2 focus-visible:outline-none"
        />
      </label>
      <div role="group" aria-label="City" className="flex gap-1.5">
        {CITIES.map((c) => (
          <Chip key={c} size="sm" pressed={filters.city === c} onClick={() => update({ ...filters, city: c })}>
            {c}
          </Chip>
        ))}
      </div>
      <Button variant="line" size="sm" aria-pressed={extras.saved} onClick={() => update(filters, { saved: !extras.saved })} className={cn(extras.saved && "border-green text-green")}>
        <Heart aria-hidden className={cn("size-4", extras.saved && "fill-current")} strokeWidth={1.6} />
        Saved homes{savedCount ? ` (${savedCount})` : ""}
      </Button>
      <Button size="sm" onClick={saveSearch}>
        Save this search
      </Button>
      {toast}
    </div>
  );
}

export function SearchPillFallback() {
  return <div aria-hidden className={cn(pillClass, "mt-7 h-[64px]")} />;
}
