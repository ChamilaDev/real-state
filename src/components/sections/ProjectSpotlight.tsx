import { FileText } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { TextLink } from "@/components/ui/TextLink";
import { featuredProject, home, projects } from "@/content/site-content";
import { shortPrice } from "@/lib/listing-filters";
import { cn, liftClasses } from "@/lib/utils";
import { SalesProgress } from "./SalesProgress";
import { SectionHeading } from "./SectionHeading";

/** "From $1,940,000" → "From $1.94M"; text without a number is returned as is. */
const shortFrom = (from: string) => {
  const price = Number(from.replace(/\D/g, ""));
  return price ? `From ${shortPrice({ mode: "buy", price })}` : from;
};

/** Forest section: The Arbor with a clip-revealed render and floating sales card, then three more projects. */
export function ProjectSpotlight() {
  const p = featuredProject;
  const sold = Math.round((p.reserved / p.residences) * 100);

  return (
    <section aria-labelledby="spotlight-heading" className="overflow-hidden bg-forest py-24 text-night-1 lg:py-[120px]">
      <div className="wrap grid items-center gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-[72px]">
        <div className="relative pb-10 lg:pb-0">
          <Photo tone="dusk" caption={p.photo} src={p.src} captionPlacement="top-left" reveal className="h-[380px] rounded-panel md:h-[480px] lg:h-[560px]" />
          <SalesProgress
            percent={sold}
            note={`${p.reserved} of ${p.residences} residences reserved`}
            className="absolute right-4 bottom-0 w-[230px] md:right-6 lg:-right-7 lg:bottom-10 lg:w-[250px]"
          />
        </div>

        <div>
          <SectionHeading id="spotlight-heading" eyebrow={`New project · ${p.place}`} title={p.name} onDark />
          <Reveal delay={0.1}>
            <p className="text-lead mt-5 text-night-2">{p.spotlight}</p>
          </Reveal>
          <Reveal stagger={0.1} className="mt-9 grid grid-cols-3 gap-5 border-y border-white/12 py-6">
            {p.highlights.map(([value, label]) => (
              <RevealItem key={label}>
                <p className="num text-[clamp(20px,2vw,24px)] text-white">{value}</p>
                <p className="text-[12.5px] leading-[1.45] text-night-3">{label}</p>
              </RevealItem>
            ))}
          </Reveal>
          <Reveal delay={0.2} className="mt-9 flex flex-wrap gap-3">
            <Button href="/projects" variant="white" arrow>
              Explore the project
            </Button>
            <Button href="/contact?type=Buying" variant="ghost-white">
              <FileText aria-hidden className="size-4" strokeWidth={1.6} />
              Download brochure
            </Button>
          </Reveal>
        </div>
      </div>

      <div className="wrap mt-20">
        <div className="mb-6 flex items-center justify-between gap-4">
          <h3 className="text-h4 text-white">{home.projects.more}</h3>
          <TextLink href="/projects" onDark arrow>
            All projects
          </TextLink>
        </div>
        <Reveal stagger={0.08} className="grid gap-5 md:grid-cols-3">
          {projects.slice(0, 3).map((proj) => (
            <RevealItem key={proj.name}>
              <Link
                href="/projects"
                className={cn(
                  "group flex items-center gap-[18px] rounded-[20px] border border-white/8 bg-white/5 p-3.5 transition-colors hover:bg-white/8",
                  liftClasses,
                )}
              >
                <Photo tone={proj.tone} src={proj.src} alt="" zoom sizes="110px" className="h-[90px] w-[110px] flex-none rounded-[14px]" />
                <div className="min-w-0">
                  <p className="font-medium text-white">{proj.name}</p>
                  <p className="text-[12.5px] text-night-3">
                    {proj.place} · {proj.kind}
                  </p>
                  <p className="mt-1.5 text-[14px] text-mint-dark">{shortFrom(proj.from)}</p>
                </div>
              </Link>
            </RevealItem>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
