import { Compass, KeyRound, Leaf, MessageSquare, type LucideIcon } from "lucide-react";
import type { Metadata } from "next";
import { OfficeCards } from "@/components/about/OfficeCards";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Photo } from "@/components/ui/Photo";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { TextLink } from "@/components/ui/TextLink";
import { about, aboutPage, type Tone } from "@/content/site-content";
import { cn, liftClasses } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About us",
  description: "An independent agency in Sydney and Melbourne, still run by its founders since 1999.",
  alternates: { canonical: "/about" },
};

const valueIcons: Record<string, LucideIcon> = { compass: Compass, key: KeyRound, chat: MessageSquare, leaf: Leaf };

export default function AboutPage() {
  return (
    <main>
      <section className="pt-14 pb-12 lg:pt-20 lg:pb-16">
        <div className="wrap">
          <Eyebrow animate>{aboutPage.eyebrow}</Eyebrow>
          <SplitHeadline as="h1" trigger="load" text={aboutPage.title} tail={aboutPage.tail} className="text-d1 mt-[22px] max-w-[1100px]" />
        </div>
      </section>

      <section aria-labelledby="our-story" className="pb-24 lg:pb-[110px]">
        <div className="wrap">
          <Photo tone="deep" caption={aboutPage.foundersPhoto} src={aboutPage.foundersSrc} sizes="100vw" reveal priority className="h-[360px] rounded-[28px] md:h-[480px] lg:h-[620px] lg:rounded-hero" />
          <div className="mt-14 grid gap-8 lg:mt-20 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <h2 id="our-story" className="text-d3">
                {about.story}
              </h2>
            </Reveal>
            <Reveal delay={0.15} className="flex flex-col gap-[18px] text-[17px] leading-[1.75] text-ink-2">
              {about.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      <section aria-labelledby="timeline" className="bg-forest py-24 text-night-1 lg:py-[110px]">
        <div className="wrap">
          <Reveal>
            <h2 id="timeline" className="eyebrow text-mint-dark">
              {aboutPage.timelineEyebrow}
            </h2>
          </Reveal>
          <Reveal stagger={0.1} className="mt-12">
            <ol className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
              {about.timeline.map(([year, title, text], i, all) => (
                <li key={year} className={cn(i > 0 && "lg:pl-7", i < all.length - 1 && "lg:pr-7")}>
                  <RevealItem>
                    <p className={cn("num text-[48px] leading-none lg:text-[60px]", i === all.length - 1 ? "text-mint-dark" : "text-white")}>{year}</p>
                    <div aria-hidden className="my-6 h-px bg-white/18" />
                    <h3 className="text-h4 text-white">{title}</h3>
                    <p className="mt-2 text-[14.5px] leading-[1.6] text-night-2">{text}</p>
                  </RevealItem>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="values" className="py-24 lg:py-[120px]">
        <div className="wrap">
          <SectionHeading id="values" eyebrow={aboutPage.valuesEyebrow} title={aboutPage.valuesTitle} className="max-w-[680px]" />
          <Reveal stagger={0.08} className="mt-[52px] grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {about.values.map(([icon, title, text]) => {
              const Icon = valueIcons[icon];
              return (
                <RevealItem key={title}>
                  <article className={cn("group h-full rounded-card", liftClasses)}>
                    <div className="h-full rounded-card border border-line bg-white px-7 py-[30px] transition-colors duration-450 group-hover:border-transparent">
                      <span className="inline-flex size-[52px] items-center justify-center rounded-2xl bg-mint text-forest">
                        <Icon aria-hidden className="size-6" strokeWidth={1.6} />
                      </span>
                      <h3 className="text-h4 mt-6">{title}</h3>
                      <p className="mt-2.5 text-[14.5px] leading-[1.6] text-ink-2">{text}</p>
                    </div>
                  </article>
                </RevealItem>
              );
            })}
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="leadership" className="bg-sage py-24 lg:py-[110px]">
        <div className="wrap">
          <SectionHeading
            id="leadership"
            eyebrow={aboutPage.leadersEyebrow}
            title={aboutPage.leadersTitle}
            aside={
              <TextLink href="/agents" arrow>
                {aboutPage.allAgents}
              </TextLink>
            }
          />
          <Reveal stagger={0.08} className="mt-11 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-[22px] lg:grid-cols-4">
            {about.leaders.map(([name, role, tone]) => (
              <RevealItem key={name} className="group flex flex-col gap-3.5">
                <Photo tone={tone as Tone} caption="Portrait" alt="" zoom className="aspect-[4/5] rounded-card" />
                <div>
                  <h3 className="text-h4">{name}</h3>
                  <p className="text-[14px] text-ink-2">{role}</p>
                </div>
              </RevealItem>
            ))}
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="offices" className="py-24 lg:py-[120px]">
        <div className="wrap">
          <Reveal>
            <h2 id="offices" className="eyebrow">
              {aboutPage.officesEyebrow}
            </h2>
          </Reveal>
          <OfficeCards />
        </div>
      </section>
    </main>
  );
}
