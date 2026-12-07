import Link from "next/link";
import { Photo } from "@/components/ui/Photo";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { TextLink } from "@/components/ui/TextLink";
import { featuredPost, home, posts } from "@/content/site-content";
import { SectionHeading } from "./SectionHeading";

const teasers = [
  { cat: "Market", title: featuredPost.title, mins: featuredPost.mins, tone: featuredPost.tone, src: featuredPost.src },
  ...posts.slice(0, 2),
];

/** Market notes (sage): three journal teasers with photo zoom on hover. */
export function JournalTeasers() {
  return (
    <section aria-labelledby="journal-heading" className="bg-sage pt-24 pb-24 lg:pt-[110px] lg:pb-[120px]">
      <div className="wrap">
        <SectionHeading
          id="journal-heading"
          eyebrow={home.journal.eyebrow}
          title={home.journal.title}
          aside={
            <TextLink href="/journal" arrow>
              All articles
            </TextLink>
          }
        />
        <Reveal stagger={0.08} className="mt-12 grid gap-10 md:grid-cols-3 md:gap-6">
          {teasers.map((post) => (
            <RevealItem key={post.title}>
              <Link href="/journal" className="group flex flex-col gap-[18px]">
                <Photo tone={post.tone} src={post.src} sizes="(max-width: 768px) 100vw, 33vw" alt="" reveal zoom className="aspect-[4/3] rounded-card" />
                <p className="text-[12.5px] font-semibold tracking-[0.1em] text-ink-3 uppercase">
                  {post.cat} · {post.mins} min
                </p>
                <h3 className="text-h4 transition-colors group-hover:text-green">{post.title}</h3>
              </Link>
            </RevealItem>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
