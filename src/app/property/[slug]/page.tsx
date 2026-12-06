import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { listings } from "@/content/site-content";
import { formatPrice } from "@/lib/listing-filters";

type Props = { params: Promise<{ slug: string }> };

const findListing = (slug: string) => listings.find((l) => l.slug === slug);

export function generateStaticParams() {
  return listings.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const listing = findListing((await params).slug);
  if (!listing) return { title: "Home not found" };
  return {
    title: `${listing.address}, ${listing.suburb}`,
    description: `${listing.beds} bed, ${listing.baths} bath ${listing.type.toLowerCase()} ${
      listing.mode === "buy" ? "for sale" : "for rent"
    } in ${listing.suburb}. ${formatPrice(listing)}.`,
  };
}

export default async function PropertyPage({ params }: Props) {
  const listing = findListing((await params).slug);
  if (!listing) notFound();

  return (
    <main className="wrap py-[120px]">
      <p className="eyebrow">{listing.mode === "buy" ? "For sale" : "For rent"}</p>
      <h1 className="text-d1 mt-6">{listing.address}</h1>
      <p className="text-lead mt-4">{listing.suburb}</p>
      <p className="num mt-8 text-[36px] text-forest">{formatPrice(listing)}</p>
    </main>
  );
}
