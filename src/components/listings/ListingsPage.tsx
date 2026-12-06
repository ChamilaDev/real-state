import Link from "next/link";
import { Suspense } from "react";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { listingsPage, type Mode } from "@/content/site-content";
import { ListingsResults, ListingsResultsFallback } from "./ListingsResults";
import { ModeSwitch, ModeSwitchFallback } from "./ModeSwitch";
import { SearchPill, SearchPillFallback } from "./SearchPill";

/**
 * Shared /buy and /rent page. The header copy is static (prerendered); the parts that read
 * the URL (switch, search pill, results) each sit in their own Suspense boundary.
 */
export function ListingsPage({ mode }: { mode: Mode }) {
  const copy = listingsPage[mode];

  return (
    <main>
      <section className="bg-sage pt-12 pb-10">
        <div className="wrap">
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-1.5 text-[12.5px] text-ink-3">
              <li>
                <Link href="/" className="hover:text-ink">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-ink-2">
                {copy.title}
              </li>
            </ol>
          </nav>
          <div className="mt-[18px] flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-[640px]">
              <SplitHeadline as="h1" trigger="load" text={copy.title} className="text-d2" />
              <p className="text-lead mt-3 text-[17px]">{copy.sub}</p>
            </div>
            <Suspense fallback={<ModeSwitchFallback mode={mode} />}>
              <ModeSwitch mode={mode} />
            </Suspense>
          </div>
          <Suspense fallback={<SearchPillFallback />}>
            <SearchPill mode={mode} />
          </Suspense>
        </div>
      </section>

      <section aria-label="Results" className="pt-10 pb-24 lg:pb-[120px]">
        <Suspense fallback={<ListingsResultsFallback />}>
          <ListingsResults mode={mode} />
        </Suspense>
      </section>
    </main>
  );
}
