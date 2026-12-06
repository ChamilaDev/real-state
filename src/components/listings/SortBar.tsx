"use client";

import { Chip } from "@/components/ui/Chip";
import { SORTS, type Sort } from "@/lib/listing-filters";

/** Sort chips: Featured, Newest, Price low → high, Price high → low. */
export function SortBar({ value, onChange }: { value: Sort; onChange: (sort: Sort) => void }) {
  return (
    <div role="group" aria-labelledby="sort-label" className="flex flex-wrap items-center gap-2">
      <span id="sort-label" className="mr-1 text-[12.5px] font-semibold tracking-[0.1em] text-ink-3 uppercase">
        Sort
      </span>
      {SORTS.map((s) => (
        <Chip key={s.value} size="sm" pressed={value === s.value} onClick={() => onChange(s.value)}>
          {s.label}
        </Chip>
      ))}
    </div>
  );
}
