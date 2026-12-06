"use client";

import { useRouter } from "next/navigation";
import { Segmented } from "@/components/ui/Segmented";
import type { Mode } from "@/content/site-content";
import { buildQuery, useListingFilters } from "@/lib/use-listing-filters";

const MODES = [
  { value: "buy" as Mode, label: "Buy" },
  { value: "rent" as Mode, label: "Rent" },
];

/** Buy / Rent: navigates between /buy and /rent, keeps the other filters and drops the price. */
export function ModeSwitch({ mode }: { mode: Mode }) {
  const router = useRouter();
  const { filters, extras } = useListingFilters(mode);

  const go = (next: Mode) => {
    if (next === mode) return;
    const query = buildQuery({ ...filters, mode: next, price: "Any" }, extras);
    router.push(query ? `/${next}?${query}` : `/${next}`);
  };

  return <Segmented label="Buy or rent" options={MODES} value={mode} onChange={go} className="[&>button]:min-w-24" />;
}

/** Same footprint while search params load. */
export function ModeSwitchFallback({ mode }: { mode: Mode }) {
  return (
    <div aria-hidden className="inline-flex gap-1 rounded-full bg-sage-2 p-1">
      {MODES.map((m) => (
        <span
          key={m.value}
          className={`inline-flex h-[38px] min-w-24 items-center justify-center rounded-full font-display text-[14px] font-medium ${
            m.value === mode ? "bg-white text-ink shadow-seg" : "text-ink-2"
          }`}
        >
          {m.label}
        </span>
      ))}
    </div>
  );
}
