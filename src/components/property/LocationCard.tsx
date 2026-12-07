import { House } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";
import type { PropertyView } from "@/lib/property";
import { propertyIcons } from "./icons";

type LocationCardProps = { landmark: string; nearby: PropertyView["nearby"]; address: string };

/** Stylised map with the home pin and a landmark tag, next to the nearby places list. */
export function LocationCard({ landmark, nearby, address }: LocationCardProps) {
  return (
    <Reveal>
      <h3 className="text-h4 text-[22px]">Location</h3>
      <div className="mt-[18px] grid gap-5 md:grid-cols-[1.2fr_1fr]">
        <div className="relative h-[280px] overflow-hidden rounded-card bg-map-land sm:h-[320px]">
          <svg viewBox="0 0 480 320" preserveAspectRatio="xMidYMid slice" aria-hidden className="absolute inset-0 size-full">
            <path d="M300 0 C330 80 420 110 480 120 L480 0Z M480 210 C400 220 380 280 400 320 L480 320Z" className="fill-map-water" />
            <path d="M60 40h110v80H60z" className="fill-map-park" />
            <g className="fill-none stroke-white" strokeWidth={8}>
              <path d="M0 170 C160 150 300 190 480 180" />
              <path d="M220 0 C230 120 200 220 240 320" />
            </g>
            <g className="fill-none stroke-white" strokeWidth={3}>
              <path d="M0 70 L480 40M100 0 L140 320M0 260 L480 280M340 0 L320 320" />
            </g>
          </svg>
          <span
            role="img"
            aria-label={`${address} on the map`}
            className="absolute top-[52%] left-[52%] inline-flex size-10 -translate-x-1/2 -translate-y-full items-center justify-center rounded-full bg-forest text-white shadow-pin after:absolute after:-bottom-[5px] after:left-1/2 after:size-2.5 after:-translate-x-1/2 after:rotate-45 after:rounded-[2px] after:bg-forest"
          >
            <House aria-hidden className="relative z-[1] size-4" strokeWidth={1.6} />
          </span>
          <Tag className="absolute top-[16%] left-1/2 -translate-x-1/2 sm:left-[44%] sm:translate-x-0">{landmark}</Tag>
        </div>
        <ul>
          {nearby.map(({ icon, name, meta }) => {
            const Icon = propertyIcons[icon];
            return (
              <li key={name} className="flex items-center gap-3 border-b border-line py-3.5 last:border-b-0">
                <span className="inline-flex size-[38px] flex-none items-center justify-center rounded-xl bg-sage text-green">
                  <Icon aria-hidden className="size-[18px]" strokeWidth={1.6} />
                </span>
                <div>
                  <p className="font-medium">{name}</p>
                  <p className="text-[12.5px] text-ink-3">{meta}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </Reveal>
  );
}
