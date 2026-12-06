"use client";

import { SlidersHorizontal } from "lucide-react";
import type { ReactNode } from "react";
import { Checkbox } from "@/components/ui/Checkbox";
import { Chip } from "@/components/ui/Chip";
import { Segmented } from "@/components/ui/Segmented";
import { TextLink } from "@/components/ui/TextLink";
import { listingsPage, type Feature, type PropertyType } from "@/content/site-content";
import { FEATURES, PRICE_OPTIONS, PROPERTY_TYPES, type Filters } from "@/lib/listing-filters";
import { cn } from "@/lib/utils";

type FilterPanelProps = {
  filters: Filters;
  onChange: (next: Filters) => void;
  onClearAll: () => void;
  /** Panel header with "Filters" + Clear all (off inside the mobile Sheet, which has its own). */
  header?: boolean;
  className?: string;
};

const counts = (max: number) => Array.from({ length: max + 1 }, (_, n) => ({ value: n, label: n ? `${n}+` : "Any" }));
const BEDS = counts(5);
const BATHS = counts(3);
const CARS = counts(2);

const toggle = <T,>(list: T[], value: T) => (list.includes(value) ? list.filter((x) => x !== value) : [...list, value]);

function Group({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-[13px] font-semibold text-ink">{label}</p>
      {children}
    </div>
  );
}

/** Property type, price, beds/baths/cars and features. Every change goes straight to the URL. */
export function FilterPanel({ filters, onChange, onClearAll, header = true, className }: FilterPanelProps) {
  const set = (patch: Partial<Filters>) => onChange({ ...filters, ...patch });

  return (
    <div className={cn("flex flex-col gap-[26px]", className)}>
      {header && (
        <div className="flex items-center justify-between">
          <h2 className="text-h4 flex items-center gap-2.5">
            <SlidersHorizontal aria-hidden className="size-[18px]" strokeWidth={1.6} />
            Filters
          </h2>
          <button
            type="button"
            onClick={onClearAll}
            className="cursor-pointer font-display text-[14px] font-medium text-green hover:text-forest"
          >
            Clear all
          </button>
        </div>
      )}

      <Group label="Property type">
        <div className="flex flex-wrap gap-2">
          {PROPERTY_TYPES.map((t: PropertyType) => (
            <Chip key={t} size="sm" pressed={filters.types.includes(t)} onClick={() => set({ types: toggle(filters.types, t) })}>
              {t}
            </Chip>
          ))}
        </div>
      </Group>

      <hr className="border-line" />

      <Group label={filters.mode === "buy" ? "Price" : "Weekly rent"}>
        <div className="flex flex-wrap gap-2">
          {PRICE_OPTIONS[filters.mode].map(([label]) => (
            <Chip key={label} size="sm" pressed={filters.price === label} onClick={() => set({ price: label })}>
              {label}
            </Chip>
          ))}
        </div>
      </Group>

      <hr className="border-line" />

      <Group label="Bedrooms">
        <Segmented label="Bedrooms" size="sm" fullWidth options={BEDS} value={filters.beds} onChange={(beds) => set({ beds })} />
      </Group>
      <Group label="Bathrooms">
        <Segmented label="Bathrooms" size="sm" fullWidth options={BATHS} value={filters.baths} onChange={(baths) => set({ baths })} />
      </Group>
      <Group label="Car spaces">
        <Segmented label="Car spaces" size="sm" fullWidth options={CARS} value={filters.cars} onChange={(cars) => set({ cars })} />
      </Group>

      <hr className="border-line" />

      <Group label="Features">
        <div className="flex flex-col gap-3.5">
          {FEATURES.map((f: Feature) => (
            <Checkbox key={f} checked={filters.features.includes(f)} onChange={() => set({ features: toggle(filters.features, f) })}>
              {f}
            </Checkbox>
          ))}
        </div>
      </Group>

      <div className="rounded-2xl bg-sage p-4">
        <p className="text-[14px] font-medium text-ink">{listingsPage.well.title}</p>
        <p className="mt-1 text-[12.5px] leading-[1.45] text-ink-2">{listingsPage.well.text}</p>
        <TextLink href={listingsPage.well.href} arrow className="mt-2.5 text-[14px]">
          {listingsPage.well.link}
        </TextLink>
      </div>
    </div>
  );
}
