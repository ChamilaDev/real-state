import { Bath, BedDouble, Car, Maximize } from "lucide-react";
import Link from "next/link";
import { FavButton } from "@/components/ui/FavButton";
import { Photo } from "@/components/ui/Photo";
import { Tag } from "@/components/ui/Tag";
import type { Listing } from "@/content/site-content";
import { formatPrice } from "@/lib/listing-filters";
import { cn, liftClasses } from "@/lib/utils";

type PropertyCardProps = { listing: Listing; className?: string; sizes?: string };

/**
 * White card: 4:3 photo with For sale/rent + badge tags and a heart, price, address, suburb, facts.
 * The address link stretches over the whole card; the heart sits above it.
 */
export function PropertyCard({ listing, className, sizes = "(max-width: 768px) 90vw, 33vw" }: PropertyCardProps) {
  const href = `/property/${listing.slug}`;
  const facts = [
    { icon: BedDouble, label: `${listing.beds} bed` },
    { icon: Bath, label: `${listing.baths} bath` },
    { icon: Car, label: `${listing.cars} car` },
    { icon: Maximize, label: listing.area },
  ];

  return (
    <article className={cn("group h-full rounded-card", liftClasses, className)}>
      <div className="relative flex h-full flex-col overflow-hidden rounded-card border border-line bg-white transition-colors duration-450 group-hover:border-transparent">
        <Photo tone={listing.tone} caption={listing.photo} src={listing.src} alt="" zoom sizes={sizes} className="aspect-[4/3]">
          <div className="pointer-events-none absolute top-3.5 left-3.5 z-[2] flex flex-wrap gap-1.5 pr-16">
            <Tag variant="green">{listing.mode === "buy" ? "For sale" : "For rent"}</Tag>
            <Tag>{listing.badge}</Tag>
          </div>
        </Photo>
        <FavButton slug={listing.slug} label={listing.address} className="absolute top-3.5 right-3.5 z-10" />

        <div className="flex flex-1 flex-col px-6 pt-[22px] pb-6">
          <div className="flex items-baseline justify-between gap-3">
            <p className="num text-[24px] leading-tight text-forest">{formatPrice(listing)}</p>
            <span className="text-[12.5px] text-ink-3">{listing.type}</span>
          </div>
          <h3 className="mt-1.5 font-sans text-[17px] leading-snug font-medium tracking-normal text-ink">
            <Link
              href={href}
              className={cn(
                "after:absolute after:inset-0 after:z-[1] after:rounded-card",
                "focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-green",
              )}
            >
              {listing.address}
            </Link>
          </h3>
          <p className="text-[14px] text-ink-2">{listing.suburb}</p>
          <hr className="mt-[18px] mb-4 border-line" />
          <ul className="flex flex-wrap gap-x-4 gap-y-1 text-[14px] text-ink-2">
            {facts.map(({ icon: Icon, label }) => (
              <li key={label} className="inline-flex items-center gap-1.5">
                <Icon aria-hidden className="size-4" strokeWidth={1.6} />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}
