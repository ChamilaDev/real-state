import { FileText } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { Tag } from "@/components/ui/Tag";
import { featuredProject, projectsPage } from "@/content/site-content";
import { SoldBar } from "./SoldBar";

/** Forest card, two columns: clip-revealed render with the sales tag | details, price grid, progress, actions. */
export function FeaturedProjectCard() {
  const p = featuredProject;
  const sold = Math.round((p.reserved / p.residences) * 100);
  const enquire = `/contact?type=Buying&project=${encodeURIComponent(p.name)}`;

  return (
    <section aria-labelledby="featured-project" className="pb-24 lg:pb-[100px]">
      <div className="wrap">
        <div className="grid overflow-hidden rounded-[28px] bg-forest text-night-1 lg:grid-cols-[1.3fr_1fr] lg:rounded-hero">
          <Photo tone="dusk" caption={projectsPage.featuredPhoto} src={projectsPage.featuredSrc} reveal className="min-h-[340px] md:min-h-[440px] lg:min-h-[560px]">
            <Tag variant="green" className="absolute top-[22px] left-[22px]">
              Selling now · {sold}% sold
            </Tag>
          </Photo>
          <Reveal className="flex flex-col gap-6 px-6 py-10 md:px-12 md:py-14 lg:px-[52px]">
            <Eyebrow onDark>{p.place} · featured</Eyebrow>
            <SplitHeadline id="featured-project" text={p.name} className="text-d2 text-white" />
            <p className="text-[17px] leading-[1.65] text-night-2">{p.blurb}</p>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-[18px] border-y border-white/12 py-[22px]">
              {p.prices.map(([label, price]) => (
                <div key={label} className="flex flex-col-reverse">
                  <dd className="num text-[18px] text-white sm:text-[20px]">{price}</dd>
                  <dt className="text-[12.5px] text-night-3">{label}</dt>
                </div>
              ))}
            </dl>
            <div className="flex flex-col gap-2">
              <div className="flex justify-between gap-4 text-[12.5px]">
                <span className="text-night-2">
                  {p.reserved} of {p.residences} reserved
                </span>
                <span className="text-mint-dark">Completion {p.completion}</span>
              </div>
              <SoldBar percent={sold} label={`${p.name}: ${sold}% reserved`} onDark />
            </div>
            <div className="mt-auto flex flex-wrap gap-3 pt-2">
              <Button href={enquire} variant="white" arrow>
                {projectsPage.visit}
              </Button>
              <Button href={enquire} variant="ghost-white">
                <FileText aria-hidden className="size-4" strokeWidth={1.6} />
                Brochure
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
