import { Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { Tag } from "@/components/ui/Tag";
import { agentStats } from "@/lib/agents";
import type { Agent } from "@/lib/property";
import { cn, liftClasses, telHref } from "@/lib/utils";

/** 4:5 portrait with office tag, name, role, area, team stat line, Call (tel:) and Message. */
export function AgentCard({ agent }: { agent: Agent }) {
  const [primary, secondary] = agentStats(agent);
  const first = agent.name.split(" ")[0];
  return (
    <article className={cn("group h-full rounded-card", liftClasses)}>
      <div className="flex h-full flex-col overflow-hidden rounded-card border border-line bg-white transition-colors duration-450 group-hover:border-transparent">
        <Photo tone={agent.tone} caption="Portrait" alt="" zoom className="aspect-[4/5]">
          <Tag className="absolute top-3.5 left-3.5">{agent.office}</Tag>
        </Photo>
        <div className="flex flex-1 flex-col px-[22px] pt-5 pb-[22px]">
          <h3 className="text-h4">{agent.name}</h3>
          <p className="text-[14px] text-green">{agent.role}</p>
          <p className="mt-2 mb-3.5 text-[12.5px] text-ink-3">{agent.area}</p>
          <p className="mt-auto flex flex-wrap gap-x-3.5 border-t border-line pt-3.5 text-[14px]">
            <span className="font-medium">{primary}</span>
            <span aria-hidden className="text-ink-3">
              ·
            </span>
            <span className="text-ink-2">{secondary}</span>
          </p>
          <div className="mt-4 flex gap-2">
            <Button href={telHref(agent.phone)} variant="line" size="xs" className="grow" aria-label={`Call ${agent.name} on ${agent.phone}`}>
              <Phone aria-hidden className="size-3.5" strokeWidth={1.6} />
              Call
            </Button>
            <Button href={`/contact?agent=${agent.slug}`} variant="dark" size="xs" className="grow" aria-label={`Message ${first}`}>
              Message
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}
