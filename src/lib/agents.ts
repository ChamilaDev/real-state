import type { Agent } from "@/lib/property";
import { projectStats } from "@/content/site-content";

/** Card stat line per team: Sales "412 sold · 17 days on market", Leasing "540 leased · 9 days to lease", Projects "612 sold · 7 projects". */
export function agentStats(agent: Agent): [string, string] {
  if (agent.team === "Leasing") return [`${agent.count} leased`, `${agent.days} days to lease`];
  if (agent.team === "Projects") return [`${agent.count} sold`, `${projectStats[0][0]} projects`];
  return [`${agent.count} sold`, `${agent.days} days on market`];
}
