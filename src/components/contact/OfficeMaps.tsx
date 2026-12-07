import { Clock, MapPin } from "lucide-react";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { site } from "@/content/site-content";
import { cn, directionsHref, telHref } from "@/lib/utils";

const pins = [
  { left: "51%", top: "50%" },
  { left: "44%", top: "52%" },
];

/** Two office cards with a stylised map and a "Laurel & Vale" pin. */
export function OfficeMaps() {
  return (
    <Reveal stagger={0.08} className="mt-8 grid gap-6 md:grid-cols-2">
      {site.offices.map((office, i) => (
        <RevealItem key={office.city} className="overflow-hidden rounded-card border border-line bg-white">
          <div className="relative h-[220px] overflow-hidden bg-map-land sm:h-[280px]">
            <svg viewBox="0 0 600 280" preserveAspectRatio="xMidYMid slice" aria-hidden className="absolute inset-0 size-full">
              <path d={i ? "M0 200 C120 190 160 240 140 280 L0 280Z" : "M420 0 C450 80 540 100 600 110 L600 0Z"} className="fill-map-water" />
              <path d={i ? "M380 40h130v90H380z" : "M80 160h120v80H80z"} className="fill-map-park" />
              <g className="fill-none stroke-white" strokeWidth={9}>
                <path d="M0 130 C200 110 380 150 600 140" />
                <path d="M300 0 C310 100 280 200 320 280" />
              </g>
              <g className="stroke-white" strokeWidth={3}>
                <path d="M0 60 L600 40M140 0 L180 280M0 230 L600 250M460 0 L440 280" />
              </g>
            </svg>
            <a
              href={directionsHref(office.lines)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${site.name} ${office.city} on Google Maps (opens in a new tab)`}
              style={pins[i]}
              className={cn(
                "absolute inline-flex h-8 -translate-x-1/2 -translate-y-full items-center gap-1.5 rounded-full bg-forest px-3 font-display text-[13px] font-semibold whitespace-nowrap text-white shadow-pin transition-transform duration-250 hover:scale-105",
                "after:absolute after:-bottom-[5px] after:left-1/2 after:-ml-[5px] after:size-2.5 after:rotate-45 after:rounded-[2px] after:bg-forest",
              )}
            >
              <MapPin aria-hidden className="relative z-[1] size-3.5" strokeWidth={1.8} />
              <span className="relative z-[1]">{site.name}</span>
            </a>
          </div>
          <div className="px-7 py-[26px]">
            <h3 className="text-h4 text-[24px]">{office.city}</h3>
            <p className="mt-1.5 text-ink-2">{office.lines.join(", ")}</p>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[14px]">
              <span className="inline-flex items-center gap-2 text-ink-2">
                <Clock aria-hidden className="size-4" strokeWidth={1.6} />
                {office.hours}
              </span>
              <a href={telHref(office.phone)} className="font-medium text-green hover:underline">
                {office.phone}
              </a>
            </div>
          </div>
        </RevealItem>
      ))}
    </Reveal>
  );
}
