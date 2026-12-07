import { Counter } from "@/components/ui/Counter";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { projectStats, projectsPage } from "@/content/site-content";

/** H1 left; lead and three counting stats right. */
export function ProjectsHero() {
  return (
    <section className="pt-14 pb-12 lg:pt-[72px] lg:pb-14">
      <div className="wrap grid items-end gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-[72px]">
        <div>
          <Eyebrow animate>{projectsPage.eyebrow}</Eyebrow>
          <SplitHeadline as="h1" trigger="load" text={projectsPage.title} accent={projectsPage.accent} className="text-d1 mt-[22px]" />
        </div>
        <Reveal trigger="load" delay={0.5}>
          <p className="text-lead">{projectsPage.lead}</p>
          <Reveal stagger={0.1} trigger="load" delay={0.6} className="mt-7 grid grid-cols-3 gap-5 sm:gap-7">
            {projectStats.map(([value, label]) => (
              <RevealItem key={label}>
                <p className="num text-[30px] leading-tight text-forest sm:text-[34px]">
                  <Counter value={Number(value)} />
                </p>
                <p className="mt-1 text-[12.5px] leading-[1.45] text-ink-3">{label}</p>
              </RevealItem>
            ))}
          </Reveal>
        </Reveal>
      </div>
    </section>
  );
}
