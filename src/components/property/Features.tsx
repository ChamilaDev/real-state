import { Reveal } from "@/components/ui/Reveal";
import type { IconName } from "@/lib/property";
import { propertyIcons } from "./icons";

/** Two-column list of feature rows, each with a sage icon tile. */
export function Features({ features }: { features: [IconName, string][] }) {
  return (
    <Reveal>
      <h3 className="text-h4 text-[22px]">Features</h3>
      <ul className="mt-2.5 grid gap-x-8 sm:grid-cols-2">
        {features.map(([icon, label]) => {
          const Icon = propertyIcons[icon];
          return (
            <li key={label} className="flex items-center gap-3 border-b border-line py-3.5 text-[15px]">
              <span className="inline-flex size-[38px] flex-none items-center justify-center rounded-xl bg-sage text-green">
                <Icon aria-hidden className="size-[18px]" strokeWidth={1.6} />
              </span>
              {label}
            </li>
          );
        })}
      </ul>
    </Reveal>
  );
}
