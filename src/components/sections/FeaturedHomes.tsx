"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { PropertyCard } from "@/components/listings/PropertyCard";
import { IconButton } from "@/components/ui/IconButton";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { TextLink } from "@/components/ui/TextLink";
import { featuredSlugs, home, listings, listingTotals } from "@/content/site-content";
import { SectionHeading } from "./SectionHeading";

/** The three featured homes first, then the rest by featured rank: 3 visible on desktop, scroll for more. */
const homes = [
  ...featuredSlugs.flatMap((slug) => listings.filter((l) => l.slug === slug)),
  ...listings.filter((l) => !featuredSlugs.includes(l.slug)).sort((a, b) => a.featuredRank - b.featuredRank),
].slice(0, 6);

export function FeaturedHomes() {
  const track = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [edges, setEdges] = useState({ start: true, end: false });

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdges({ start: el.scrollLeft <= 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 });
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    measure();
    el.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      el.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  const step = (dir: 1 | -1) => {
    const el = track.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    el.scrollBy({ left: dir * (card.offsetWidth + gap), behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <section aria-labelledby="featured-heading" className="bg-sage py-24 lg:py-[110px]">
      <div className="wrap">
        <SectionHeading
            id="featured-heading"
            eyebrow={home.featured.eyebrow}
            title={home.featured.title}
            aside={
              <div className="flex items-center gap-2.5">
                <TextLink href="/buy" arrow className="mr-4">
                  View all {listingTotals.buy} homes
                </TextLink>
                <IconButton label="Previous homes" onClick={() => step(-1)} disabled={edges.start}>
                  <ArrowLeft strokeWidth={1.6} />
                </IconButton>
                <IconButton label="Next homes" variant="dark" onClick={() => step(1)} disabled={edges.end}>
                  <ArrowRight strokeWidth={1.6} />
                </IconButton>
              </div>
            }
          />

        <Reveal
          ref={track}
          stagger={0.08}
          className="-mx-5 mt-12 flex snap-x snap-mandatory scroll-px-5 gap-6 overflow-x-auto px-5 pt-2 pb-8 [scrollbar-width:none] md:-mx-10 md:scroll-px-10 md:px-10 [&::-webkit-scrollbar]:hidden"
        >
          {homes.map((listing) => (
            <RevealItem
              key={listing.slug}
              className="flex-none basis-[86%] snap-start sm:basis-[calc((100%-24px)/2)] lg:basis-[calc((100%-48px)/3)]"
            >
              <PropertyCard listing={listing} />
            </RevealItem>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
