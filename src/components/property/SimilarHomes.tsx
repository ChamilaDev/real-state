import { PropertyCard } from "@/components/listings/PropertyCard";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { TextLink } from "@/components/ui/TextLink";
import { propertyPage, type Listing, type Mode } from "@/content/site-content";

type SimilarHomesProps = { homes: Listing[]; suburbName: string; mode: Mode };

/** Sage band with three property cards that rise in turn. */
export function SimilarHomes({ homes, suburbName, mode }: SimilarHomesProps) {
  if (!homes.length) return null;
  return (
    <section aria-labelledby="similar-homes" className="bg-sage py-20 lg:pt-[100px] lg:pb-[110px]">
      <div className="wrap">
        <SectionHeading
          id="similar-homes"
          eyebrow={propertyPage.similarEyebrow}
          title={propertyPage.similarTitle}
          aside={
            <TextLink href={`/${mode}?suburb=${encodeURIComponent(suburbName)}`} arrow>
              See all in {suburbName}
            </TextLink>
          }
        />
        <Reveal stagger={0.08} className="mt-11 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {homes.map((home) => (
            <RevealItem key={home.slug}>
              <PropertyCard listing={home} sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw" />
            </RevealItem>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
