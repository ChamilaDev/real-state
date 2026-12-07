import Link from "next/link";
import { Photo } from "@/components/ui/Photo";
import { Tag, type TagVariant } from "@/components/ui/Tag";
import type { ProjectStatus, projects } from "@/content/site-content";
import { cn, liftClasses } from "@/lib/utils";
import { SoldBar } from "./SoldBar";

type Project = (typeof projects)[number];

const statusTag: Record<ProjectStatus, TagVariant> = { "Selling now": "green", "Final release": "white", "Coming soon": "brass" };

/** White card: 5:4 render with status tag, place, name, kind + architect, price, completion and sold bar. */
export function ProjectCard({ project: p }: { project: Project }) {
  const href = `/contact?type=Buying&project=${encodeURIComponent(p.name)}`;
  return (
    <article className={cn("group h-full rounded-card", liftClasses)}>
      <div className="relative flex h-full flex-col overflow-hidden rounded-card border border-line bg-white transition-colors duration-450 group-hover:border-transparent">
        <Photo tone={p.tone} caption={`Render · ${p.name}`} src={p.src} sizes="(max-width: 768px) 100vw, 33vw" alt="" zoom className="aspect-[5/4]">
          <Tag variant={statusTag[p.status]} className="absolute top-3.5 left-3.5">
            {p.status}
          </Tag>
        </Photo>
        <div className="flex flex-1 flex-col px-6 pt-[22px] pb-6">
          <p className="text-[12.5px] font-semibold tracking-[0.1em] text-ink-3 uppercase">{p.place}</p>
          <h3 className="text-h4 mt-1.5 text-[22px]">
            <Link
              href={href}
              className="after:absolute after:inset-0 after:z-[1] after:rounded-card focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-green"
            >
              {p.name}
            </Link>
          </h3>
          <p className="mt-1 text-[14px] text-ink-2">
            {p.kind} · by {p.architect}
          </p>
          <hr className="mt-[18px] mb-3.5 border-line" />
          <div className="mt-auto flex items-baseline justify-between gap-3">
            <p className="num font-medium text-forest">{p.from}</p>
            <p className="text-right text-[12.5px] text-ink-3">{p.done}</p>
          </div>
          <SoldBar percent={p.sold} label={`${p.name}: ${p.sold}% sold`} className="mt-3.5" />
          <p className="mt-2 text-[12.5px] text-ink-2">{p.sold ? `${p.sold}% sold` : "Register now"}</p>
        </div>
      </div>
    </article>
  );
}
