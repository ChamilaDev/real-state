import { Bath, BedDouble, CalendarDays, Car, Maximize } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { Tag } from "@/components/ui/Tag";
import { formatPrice } from "@/lib/listing-filters";
import type { PropertyView } from "@/lib/property";

/** Event + listed tags, H1 address, suburb lead, then price and facts between hairlines. */
export function KeyFacts({ view }: { view: PropertyView }) {
  const { listing } = view;
  const rent = listing.mode === "rent";
  const strata = listing.type === "Apartment";
  const facts = [
    { icon: BedDouble, value: String(listing.beds), label: listing.beds === 1 ? "Bedroom" : "Bedrooms" },
    { icon: Bath, value: String(listing.baths), label: listing.baths === 1 ? "Bathroom" : "Bathrooms" },
    { icon: Car, value: String(listing.cars), label: strata ? "Parking" : "Garage" },
    {
      icon: Maximize,
      value: listing.area,
      label: strata ? "Internal" : view.internal ? `Land · ${view.internal} internal` : "Land",
    },
  ];

  return (
    <div>
      <Reveal trigger="load" className="flex flex-wrap gap-2">
        <Tag variant="mint">
          <CalendarDays aria-hidden className="size-3.5" strokeWidth={1.6} />
          {view.eventTag}
        </Tag>
        <Tag variant="brass">{view.listedTag}</Tag>
      </Reveal>
      <SplitHeadline as="h1" trigger="load" delay={0.1} text={listing.address} className="text-d2 mt-[18px]" />
      <Reveal trigger="load" delay={0.3}>
        <p className="text-lead mt-1.5">
          {listing.suburb} · {view.region}
        </p>
        <div className="mt-[30px] flex flex-wrap items-end justify-between gap-6 border-y border-line py-[26px]">
          <div>
            <p className="text-[12.5px] font-semibold tracking-[0.12em] text-ink-3 uppercase">{rent ? "Weekly rent" : "Price guide"}</p>
            <p className="num mt-1 text-[32px] leading-tight text-forest sm:text-[36px]">{formatPrice(listing)}</p>
          </div>
          <dl className="flex flex-wrap gap-x-8 gap-y-4">
            {facts.map(({ icon: Icon, value, label }) => (
              <div key={label} className="flex flex-col-reverse gap-1">
                <dt className="text-[12.5px] text-ink-3">{label}</dt>
                <dd className="flex items-center gap-2 text-[20px] font-medium">
                  <Icon aria-hidden className="size-[22px] text-ink-2" strokeWidth={1.6} />
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Reveal>
    </div>
  );
}
