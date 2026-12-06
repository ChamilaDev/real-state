import { Search } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { listingsPage } from "@/content/site-content";

/** Shown when no home matches: icon tile, advice, Clear filters + Join the buyer list. */
export function EmptyResults({ onClearAll }: { onClearAll: () => void }) {
  return (
    <div className="flex flex-col items-center gap-3.5 rounded-3xl border border-line bg-white px-8 py-[72px] text-center">
      <span aria-hidden className="inline-flex size-16 items-center justify-center rounded-[20px] bg-mint text-forest">
        <Search className="size-7" strokeWidth={1.6} />
      </span>
      <h2 className="text-h4">{listingsPage.empty.title}</h2>
      <p className="max-w-[420px] text-ink-2">{listingsPage.empty.text}</p>
      <div className="mt-2 flex flex-wrap justify-center gap-2.5">
        <Button size="sm" onClick={onClearAll}>
          Clear filters
        </Button>
        <Button size="sm" variant="line" href={listingsPage.well.href}>
          {listingsPage.well.link}
        </Button>
      </div>
    </div>
  );
}
