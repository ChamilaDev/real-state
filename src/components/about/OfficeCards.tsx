import { MapPin } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { aboutPage, site } from "@/content/site-content";
import { cn, directionsHref, liftClasses } from "@/lib/utils";

/** Two office cards: photo, city, address, Directions. */
export function OfficeCards() {
  return (
    <Reveal stagger={0.08} className="mt-9 grid gap-6 md:grid-cols-2">
      {site.offices.map((office) => (
        <RevealItem key={office.city}>
          <article className={cn("group h-full rounded-card", liftClasses)}>
            <div className="h-full overflow-hidden rounded-card border border-line bg-white transition-colors duration-450 group-hover:border-transparent">
              <Photo
                tone={office.tone}
                caption={aboutPage.officePhotos[office.city as keyof typeof aboutPage.officePhotos]}
                src={aboutPage.officeSrcs[office.city as keyof typeof aboutPage.officeSrcs]}
                alt=""
                zoom
                className="h-[260px] md:h-[360px]"
              />
              <div className="flex flex-wrap items-center justify-between gap-4 px-7 py-[26px]">
                <div>
                  <h3 className="text-h4 text-[24px]">{office.city}</h3>
                  <p className="mt-1 text-[14px] text-ink-2">{office.lines.join(", ")}</p>
                </div>
                <Button
                  href={directionsHref(office.lines)}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="line"
                  size="sm"
                  aria-label={`Directions to the ${office.city} office (opens in a new tab)`}
                >
                  <MapPin aria-hidden className="size-4" strokeWidth={1.6} />
                  Directions
                </Button>
              </div>
            </div>
          </article>
        </RevealItem>
      ))}
    </Reveal>
  );
}
