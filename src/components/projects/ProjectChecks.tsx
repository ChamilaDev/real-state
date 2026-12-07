import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { projectChecks, projectsPage } from "@/content/site-content";

/** "Four checks before we list a project": heading left, 2×2 numbered cards right. */
export function ProjectChecks() {
  return (
    <section aria-labelledby="project-checks" className="py-24 lg:py-[110px]">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-[72px]">
        <Reveal>
          <Eyebrow>{projectsPage.checksEyebrow}</Eyebrow>
          <SplitHeadline id="project-checks" text={projectsPage.checksTitle} className="text-d2 mt-[18px]" />
          <p className="text-lead mt-5 text-[17px]">{projectsPage.checksLead}</p>
        </Reveal>
        <Reveal stagger={0.08}>
          <ol className="grid gap-5 sm:grid-cols-2">
            {projectChecks.map(([title, text], i) => (
              <li key={title}>
                <RevealItem className="h-full rounded-[24px] border border-line bg-white p-7">
                  <p aria-hidden className="num text-[15px] text-leaf">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="text-h4 mt-3.5">{title}</h3>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-ink-2">{text}</p>
                </RevealItem>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
