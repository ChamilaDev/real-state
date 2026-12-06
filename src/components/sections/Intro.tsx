import { Counter } from "@/components/ui/Counter";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { TextLink } from "@/components/ui/TextLink";
import { home, homeStats } from "@/content/site-content";
import { cn } from "@/lib/utils";

/** Agency intro (headline with an ink-3 tail, lead, Our story) and the four counting stats. */
export function Intro() {
  const { intro } = home;
  return (
    <section aria-labelledby="intro-heading" className="py-24 lg:pt-[120px] lg:pb-[110px]">
      <div className="wrap grid items-end gap-10 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <Eyebrow>{intro.eyebrow}</Eyebrow>
          <SplitHeadline id="intro-heading" text={intro.title} tail={intro.tail} className="text-d2 mt-5" />
        </Reveal>
        <Reveal delay={0.15} className="flex flex-col items-start gap-7">
          <p className="text-lead">{intro.lead}</p>
          <TextLink href="/about" arrow>
            Our story
          </TextLink>
        </Reveal>
      </div>

      <div className="wrap mt-14 lg:mt-[72px]">
        <Reveal stagger={0.1} className="grid grid-cols-2 gap-y-10 lg:grid-cols-4 lg:border-t lg:border-line">
          {homeStats.map((s, i) => (
            <RevealItem
              key={s.label}
              className={cn(
                "border-t border-line pt-6 lg:border-t-0 lg:pt-8",
                i % 2 === 1 && "max-lg:border-l max-lg:pl-5",
                i > 0 && "lg:border-l lg:px-7",
                i === 0 && "lg:pr-7",
              )}
            >
              <p className="text-[clamp(40px,4.4vw,56px)] leading-none text-forest">
                <Counter
                  value={s.value}
                  prefix={s.prefix}
                  suffix={s.suffix}
                  decimals={s.decimals}
                  suffixClassName={cn("text-leaf", s.suffix.trim().length > 1 && "text-[0.5em]")}
                />
              </p>
              <p className="mt-3 text-ink-2">{s.label}</p>
            </RevealItem>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
