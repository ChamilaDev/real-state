import { Download, FileBarChart, Mail } from "lucide-react";
import type { Metadata } from "next";
import { ArticleGrid } from "@/components/journal/ArticleGrid";
import { FeaturedPost } from "@/components/journal/FeaturedPost";
import { NewsletterForm } from "@/components/layout/NewsletterForm";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { journalPage } from "@/content/site-content";

export const metadata: Metadata = {
  title: "Journal",
  description: journalPage.lead,
  alternates: { canonical: "/journal" },
};

export default function JournalPage() {
  const { reports, letter } = journalPage;
  return (
    <main>
      <section className="pt-14 pb-12 lg:pt-[72px] lg:pb-14">
        <div className="wrap flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow animate>{journalPage.eyebrow}</Eyebrow>
            <SplitHeadline as="h1" trigger="load" text={journalPage.title} accent={journalPage.accent} className="text-d1 mt-[22px]" />
          </div>
          <Reveal trigger="load" delay={0.4} className="max-w-[460px]">
            <p className="text-lead">{journalPage.lead}</p>
          </Reveal>
        </div>
      </section>

      <FeaturedPost />
      <ArticleGrid />

      <section aria-label="Reports and newsletter" className="py-24 lg:pt-[110px] lg:pb-[120px]">
        <Reveal stagger={0.1} className="wrap grid gap-6 md:grid-cols-2">
          <RevealItem className="flex h-full flex-col gap-[18px] rounded-[28px] bg-forest px-7 py-10 text-night-1 md:px-12 md:py-[52px] lg:rounded-[30px]">
            <span className="inline-flex size-14 items-center justify-center rounded-[18px] bg-white/8 text-mint-dark">
              <FileBarChart aria-hidden className="size-6" strokeWidth={1.6} />
            </span>
            <h2 className="text-d3 mt-2 text-white">{reports.title}</h2>
            <p className="text-night-2">{reports.text}</p>
            <Button href={reports.href} variant="white" className="mt-2.5 self-start">
              <Download aria-hidden className="size-4" strokeWidth={1.6} />
              {reports.cta}
            </Button>
          </RevealItem>
          <RevealItem className="flex h-full flex-col gap-[18px] rounded-[28px] bg-sage px-7 py-10 md:px-12 md:py-[52px] lg:rounded-[30px]">
            <span className="inline-flex size-14 items-center justify-center rounded-[18px] bg-white text-forest">
              <Mail aria-hidden className="size-6" strokeWidth={1.6} />
            </span>
            <h2 className="text-d3 mt-2">{letter.title}</h2>
            <p className="text-ink-2">{letter.text}</p>
            <div className="mt-2.5">
              <NewsletterForm variant="light" success={letter.success} />
            </div>
          </RevealItem>
        </Reveal>
      </section>
    </main>
  );
}
