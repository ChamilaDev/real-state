import { House, KeyRound, ShieldCheck, TrendingUp, type LucideIcon } from "lucide-react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { home, services } from "@/content/site-content";
import { cn, liftClasses } from "@/lib/utils";
import { SectionHeading } from "./SectionHeading";

const icons: Record<string, LucideIcon> = { home: House, trend: TrendingUp, key: KeyRound, shield: ShieldCheck };

/** What we do: four service cards; Sell is forest. */
export function Services() {
  return (
    <section aria-labelledby="services-heading" className="pt-24 pb-20 lg:pt-[120px] lg:pb-[100px]">
      <div className="wrap">
        <SectionHeading id="services-heading" eyebrow={home.services.eyebrow} title={home.services.title} titleClassName="max-w-[720px]" />
        <Reveal stagger={0.08} className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => {
            const Icon = icons[s.icon] ?? House;
            return (
              <RevealItem key={s.title} className="h-full">
                <Link
                  href={s.href}
                  className={cn(
                    "group flex h-full min-h-[290px] flex-col gap-3.5 rounded-card border px-7 pt-[30px] pb-7",
                    liftClasses,
                    s.dark ? "border-forest bg-forest text-white" : "border-line bg-white hover:border-transparent",
                  )}
                >
                  <span
                    aria-hidden
                    className={cn(
                      "inline-flex size-[52px] items-center justify-center rounded-2xl",
                      s.dark ? "bg-white/10 text-mint-dark" : "bg-mint text-forest",
                    )}
                  >
                    <Icon className="size-6" strokeWidth={1.6} />
                  </span>
                  <h3 className="text-h4 mt-3.5">{s.title}</h3>
                  <p className={cn("text-[14px] leading-[1.5]", s.dark ? "text-night-2" : "text-ink-2")}>{s.text}</p>
                  <span className="grow" />
                  <span
                    className={cn(
                      "relative inline-flex items-center gap-2 self-start pb-0.5 font-display text-[14px] font-medium",
                      "after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:origin-left after:scale-x-0 after:bg-current",
                      "after:transition-transform after:duration-350 after:ease-out-expo group-hover:after:scale-x-100",
                      s.dark ? "text-mint-dark" : "text-green",
                    )}
                  >
                    {s.link}
                    <ArrowRight aria-hidden className="size-3.5" strokeWidth={1.6} />
                  </span>
                </Link>
              </RevealItem>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
