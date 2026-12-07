import type { Metadata } from "next";
import { FeaturedProjectCard } from "@/components/projects/FeaturedProjectCard";
import { ProjectChecks } from "@/components/projects/ProjectChecks";
import { ProjectsBrowser } from "@/components/projects/ProjectsBrowser";
import { ProjectsHero } from "@/components/projects/ProjectsHero";

export const metadata: Metadata = {
  title: "New projects",
  description: "Boutique developments we’ve checked before we list them, selling off the plan in Sydney and Melbourne.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <main>
      <ProjectsHero />
      <FeaturedProjectCard />
      <ProjectsBrowser />
      <ProjectChecks />
    </main>
  );
}
