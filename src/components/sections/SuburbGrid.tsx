import Link from "next/link";
import { Photo } from "@/components/ui/Photo";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";
import { home, suburbs } from "@/content/site-content";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./SectionHeading";

/** Bento grid: Mosman spans 2×2 (dark), four smaller tiles. Each links to /buy?suburb=…. */
export function SuburbGrid() {
  return (
    <section aria-labelledby="suburbs-heading" className="py-24 lg:py-[120px]">
      <div className="wrap">
        <SectionHeading
          id="suburbs-heading"
          eyebrow={home.suburbs.eyebrow}
          title={home.suburbs.title}
          aside={<p className="max-w-[420px] text-ink-2">{home.suburbs.note}</p>}
        />

        <Reveal
          stagger={0.08}
          className="mt-12 grid gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-4 lg:grid-rows-[280px_280px]"
        >
          {suburbs.map((s) => (
            <RevealItem key={s.name} className={cn(s.large ? "md:col-span-2 lg:row-span-2" : "")}>
              <Link
                href={`/buy?suburb=${encodeURIComponent(s.name)}`}
                className={cn("group block h-full rounded-[26px]", s.large ? "h-[340px] md:h-[380px] lg:h-full" : "h-[220px] lg:h-full")}
              >
                <Photo
                  tone={s.tone}
                  src={s.src}
                  sizes={s.large ? "(max-width: 768px) 100vw, 60vw" : "(max-width: 768px) 100vw, 30vw"}
                  alt=""
                  reveal
                  zoom
                  className="h-full rounded-[26px]"
                >
                  {s.large ? (
                    <>
                      <div aria-hidden className="absolute inset-0 bg-linear-to-b from-transparent from-45% to-forest/70" />
                      <div className="absolute inset-x-6 bottom-6 text-white md:inset-x-8 md:bottom-[30px]">
                        <p className="text-[12.5px] font-semibold tracking-[0.14em] text-mint uppercase">{s.region}</p>
                        <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
                          <h3 className="text-d3">{s.name}</h3>
                          <div className="text-right">
                            <p className="num text-[22px]">{s.median}</p>
                            <p className="text-[12.5px] text-night-1">{s.note}</p>
                          </div>
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      {/* With a real photo the label needs a dark fade and white text to stay readable. */}
                      {s.src && <div aria-hidden className="absolute inset-0 bg-linear-to-b from-transparent from-40% to-forest/75" />}
                      <div className="absolute inset-x-6 bottom-[22px]">
                        <p className={cn("text-[12.5px] font-semibold tracking-[0.12em] uppercase", s.src ? "text-mint" : "text-ink-2")}>{s.region}</p>
                        <div className="mt-1 flex items-center justify-between gap-3">
                          <h3 className={cn("text-h4 text-[24px]", s.src ? "text-white" : "text-ink")}>{s.name}</h3>
                          <Tag className="num">{s.median}</Tag>
                        </div>
                      </div>
                    </>
                  )}
                </Photo>
              </Link>
            </RevealItem>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
