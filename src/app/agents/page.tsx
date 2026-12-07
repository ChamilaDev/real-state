import type { Metadata } from "next";
import { AgentsDirectory } from "@/components/agents/AgentsDirectory";
import { CareersBand } from "@/components/agents/CareersBand";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { agentsPage } from "@/content/site-content";

export const metadata: Metadata = {
  title: "Our agents",
  description: "Meet the Laurel & Vale agents who sell, lease and manage homes in your suburb.",
  alternates: { canonical: "/agents" },
};

export default function AgentsPage() {
  return (
    <main>
      <section className="pt-14 lg:pt-[72px]">
        <div className="wrap">
          <Eyebrow animate>{agentsPage.eyebrow}</Eyebrow>
          <div className="mt-[22px] flex flex-wrap items-end justify-between gap-8">
            <SplitHeadline as="h1" trigger="load" text={agentsPage.title} accent={agentsPage.accent} className="text-d1 max-w-[760px]" />
            <Reveal trigger="load" delay={0.6} className="max-w-[400px]">
              <p className="text-lead">{agentsPage.lead}</p>
            </Reveal>
          </div>
        </div>
      </section>
      <AgentsDirectory />
      <CareersBand />
    </main>
  );
}
