"use client";

import { ArrowRight } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";
import { useToast } from "@/components/ui/Toast";
import { agents, featuredPost, journalPage } from "@/content/site-content";

/** Large photo (clip reveal) beside the category, title, excerpt, author and a read link. */
export function FeaturedPost() {
  const p = featuredPost;
  const author = agents.find((a) => a.name === p.author);
  const { show, toast } = useToast();

  return (
    <section aria-labelledby="featured-post" className="pb-20 lg:pb-[90px]">
      <div className="wrap grid items-center gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
        <Photo tone={p.tone} caption={journalPage.featuredPhoto} src={p.src} reveal priority className="h-[320px] rounded-[28px] md:h-[440px] lg:h-[520px] lg:rounded-[30px]" />
        <Reveal delay={0.3}>
          <div className="flex flex-wrap items-center gap-2.5">
            <Tag variant="green">{p.category}</Tag>
            <span className="text-[12.5px] text-ink-3">
              {p.mins} min read · {p.date}
            </span>
          </div>
          <h2 id="featured-post" className="text-d2 mt-5">
            {p.title}
          </h2>
          <p className="text-lead mt-[18px] text-[17px]">{p.excerpt}</p>
          <div className="mt-7 flex items-center gap-3">
            <span className="inline-flex size-11 flex-none items-center justify-center rounded-full bg-mint font-display text-[15px] font-semibold text-forest">
              {author?.initials ?? p.author.slice(0, 2)}
            </span>
            <div>
              <p className="font-medium">{p.author}</p>
              <p className="text-[12.5px] text-ink-3">{p.authorRole}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => show("The full report is coming soon")}
            className="group mt-7 inline-flex cursor-pointer items-center gap-2 font-display text-[15px] font-medium text-green"
          >
            <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0_1.5px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-350 group-hover:bg-[length:100%_1.5px]">
              {journalPage.readReport}
            </span>
            <ArrowRight aria-hidden className="size-4 transition-transform duration-350 group-hover:translate-x-1" strokeWidth={1.6} />
          </button>
        </Reveal>
      </div>
      {toast}
    </section>
  );
}
