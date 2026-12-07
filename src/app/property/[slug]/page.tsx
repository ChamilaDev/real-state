import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AgentEnquiry } from "@/components/property/AgentEnquiry";
import { Description } from "@/components/property/Description";
import { Features } from "@/components/property/Features";
import { FloorPlan } from "@/components/property/FloorPlan";
import { Gallery } from "@/components/property/Gallery";
import { Inspections } from "@/components/property/Inspections";
import { KeyFacts } from "@/components/property/KeyFacts";
import { LocationCard } from "@/components/property/LocationCard";
import { PropertyToolbar } from "@/components/property/PropertyToolbar";
import { RepaymentCalculator } from "@/components/property/RepaymentCalculator";
import { SimilarHomes } from "@/components/property/SimilarHomes";
import { SuburbStats } from "@/components/property/SuburbStats";
import { listings, site } from "@/content/site-content";
import { formatPrice } from "@/lib/listing-filters";
import { getPropertyView, type PropertyView } from "@/lib/property";
import { siteUrl } from "@/lib/site-url";

type Props = { params: Promise<{ slug: string }> };

/** Every listing is prerendered; any other slug is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return listings.map((l) => ({ slug: l.slug }));
}

const summary = (view: PropertyView) => {
  const { listing } = view;
  const kind = `${listing.beds} bed, ${listing.baths} bath ${listing.type.toLowerCase()} ${listing.mode === "buy" ? "for sale" : "for rent"}`;
  return `${kind} in ${view.suburbName}. ${formatPrice(listing)}. ${view.headline}`;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const view = getPropertyView((await params).slug);
  if (!view) return { title: "Home not found" };
  const { listing } = view;
  const title = `${listing.address}, ${listing.suburb}`;
  const description = summary(view);
  const path = `/property/${listing.slug}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", title, description, url: path, siteName: site.name, locale: "en_AU", ...(listing.src && { images: [listing.src] }) },
  };
}

/** schema.org RealEstateListing for search engines. */
function listingJsonLd(view: PropertyView) {
  const { listing } = view;
  const url = `${siteUrl}/property/${listing.slug}`;
  const datePosted = new Date(Date.now() - listing.daysListed * 86_400_000).toISOString().slice(0, 10);
  const residence = listing.type === "Apartment" ? "Apartment" : listing.type === "House" ? "SingleFamilyResidence" : "House";
  return {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    "@id": url,
    url,
    name: `${listing.address}, ${listing.suburb}`,
    description: [view.headline, ...view.description].join(" "),
    datePosted,
    ...(view.gallery.some((g) => g.src) && { image: view.gallery.flatMap((g) => (g.src ? [`${siteUrl}${g.src}`] : [])) }),
    offers: {
      "@type": "Offer",
      businessFunction: listing.mode === "buy" ? "http://purl.org/goodrelations/v1#Sell" : "http://purl.org/goodrelations/v1#LeaseOut",
      ...(listing.mode === "buy"
        ? { price: listing.price, priceCurrency: "AUD" }
        : {
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price: listing.price,
              priceCurrency: "AUD",
              unitCode: "WEE",
              referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "WEE" },
            },
          }),
      availability: "https://schema.org/InStock",
      seller: { "@type": "RealEstateAgent", name: site.name, telephone: site.phone, url: siteUrl },
    },
    about: {
      "@type": residence,
      name: listing.address,
      address: {
        "@type": "PostalAddress",
        streetAddress: listing.address,
        addressLocality: view.suburbName,
        addressRegion: view.state,
        postalCode: view.postcode,
        addressCountry: "AU",
      },
      numberOfRooms: listing.beds,
      numberOfBedrooms: listing.beds,
      numberOfBathroomsTotal: listing.baths,
      amenityFeature: listing.features.map((f) => ({ "@type": "LocationFeatureSpecification", name: f, value: true })),
    },
  };
}

export default async function PropertyPage({ params }: Props) {
  const view = getPropertyView((await params).slug);
  if (!view) notFound();
  const { listing, agent } = view;
  const jsonLd = JSON.stringify(listingJsonLd(view)).replace(/</g, "\\u003c");

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <section className="pt-7">
        <div className="wrap">
          <PropertyToolbar slug={listing.slug} address={listing.address} suburbName={view.suburbName} mode={listing.mode} />
          <Gallery
            photos={view.gallery}
            photoCount={view.photoCount}
            address={listing.address}
            modeLabel={listing.mode === "buy" ? "For sale" : "For rent"}
            badge={listing.badge}
          />
        </div>
      </section>

      <section className="pt-12 pb-20 lg:pb-[100px]">
        <div className="wrap grid items-start gap-14 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-16">
          <div className="flex min-w-0 flex-col gap-14">
            <KeyFacts view={view} />
            <Description headline={view.headline} paragraphs={view.description} />
            <Features features={view.features} />
            <FloorPlan ground={view.floorPlan.ground} upper={view.floorPlan.upper} note={view.floorPlan.note} />
            <Inspections
              slots={view.inspections}
              slug={listing.slug}
              address={listing.address}
              suburb={listing.suburb}
              city={listing.city}
              agentName={agent.name}
            />
            <LocationCard landmark={view.landmark} nearby={view.nearby} address={listing.address} />
            {view.repayment && <RepaymentCalculator price={listing.price} settings={view.repayment} />}
          </div>
          <aside aria-label={`Contact ${agent.name}`} className="flex flex-col gap-5">
            <AgentEnquiry agent={agent} email={view.agentEmail} topics={view.enquiryTopics} address={listing.address} region={view.region} />
            {view.suburbStats && <SuburbStats suburb={view.suburbName} stats={view.suburbStats} />}
          </aside>
        </div>
      </section>

      <SimilarHomes homes={view.similar} suburbName={view.suburbName} mode={listing.mode} />
    </main>
  );
}
