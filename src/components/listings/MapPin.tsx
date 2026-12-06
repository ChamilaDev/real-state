"use client";

import type { Listing } from "@/content/site-content";
import { shortPrice } from "@/lib/listing-filters";
import { cn } from "@/lib/utils";

type MapPinProps = {
  listing: Listing;
  selected: boolean;
  onSelect: () => void;
  /** Current map zoom; the pin is counter-scaled so it keeps its size. */
  zoom: number;
};

/** White price pill with a pointer at the listing's % position; hover/selected = forest, scale 1.08. */
export function MapPin({ listing, selected, onSelect, zoom }: MapPinProps) {
  return (
    // Zero-size anchor at the exact point; counter-scaling it keeps the pin's size and position.
    <div
      className="absolute size-0 origin-top-left"
      style={{ left: `${listing.map.x}%`, top: `${listing.map.y}%`, transform: `scale(${1 / zoom})`, zIndex: selected ? 3 : 1 }}
    >
      <button
        type="button"
        onClick={onSelect}
        aria-pressed={selected}
        aria-label={`${listing.address}, ${listing.suburb}: ${shortPrice(listing)}`}
        className={cn(
          "absolute bottom-[5px] left-0 inline-flex h-8 -translate-x-1/2 cursor-pointer items-center rounded-full px-3 font-display text-[13px] font-semibold whitespace-nowrap shadow-pin",
          "origin-bottom transition-[background-color,color,scale] duration-250 hover:z-[2] hover:scale-[1.08] hover:bg-forest hover:text-white",
          "after:absolute after:-bottom-[5px] after:left-1/2 after:-ml-[5px] after:size-2.5 after:rotate-45 after:rounded-[2px] after:bg-inherit",
          selected ? "scale-[1.08] bg-forest text-white" : "bg-white text-forest",
        )}
      >
        {shortPrice(listing)}
      </button>
    </div>
  );
}
