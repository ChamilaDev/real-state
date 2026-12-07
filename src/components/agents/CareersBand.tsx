import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { agentsPage } from "@/content/site-content";

/** Sage band: careers copy and CTA | office photo. */
export function CareersBand() {
  const c = agentsPage.careers;
  return (
    <section aria-labelledby="careers" className="pb-24 lg:pb-[120px]">
      <div className="wrap">
        <div className="grid overflow-hidden rounded-[28px] bg-sage md:grid-cols-2 lg:rounded-hero">
          <Reveal className="px-6 py-12 md:px-12 md:py-14 lg:px-14 lg:py-[60px]">
            <Eyebrow>{c.eyebrow}</Eyebrow>
            <SplitHeadline id="careers" text={c.title} className="text-d2 mt-[18px]" />
            <p className="text-lead mt-[18px] text-[17px]">{c.lead}</p>
            <Button href={c.href} arrow className="mt-7">
              {c.cta}
            </Button>
          </Reveal>
          <Photo tone={c.tone} caption={c.photo} src={c.src} reveal className="min-h-[300px] md:min-h-[420px]" />
        </div>
      </div>
    </section>
  );
}
