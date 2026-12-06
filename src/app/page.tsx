import { FeaturedHomes } from "@/components/sections/FeaturedHomes";
import { HomeHero } from "@/components/sections/HomeHero";
import { Intro } from "@/components/sections/Intro";
import { JournalTeasers } from "@/components/sections/JournalTeasers";
import { ProjectSpotlight } from "@/components/sections/ProjectSpotlight";
import { SearchPanel } from "@/components/sections/SearchPanel";
import { Services } from "@/components/sections/Services";
import { SuburbGrid } from "@/components/sections/SuburbGrid";
import { SuburbMarquee } from "@/components/sections/SuburbMarquee";
import { Testimonial } from "@/components/sections/Testimonial";

export default function HomePage() {
  return (
    <main>
      <section aria-label="Find a home" className="pt-3 md:pt-6">
        <div className="wrap max-md:px-3">
          <HomeHero />
          <SearchPanel />
        </div>
      </section>
      <Intro />
      <FeaturedHomes />
      <SuburbGrid />
      <ProjectSpotlight />
      <Services />
      <SuburbMarquee />
      <Testimonial />
      <JournalTeasers />
    </main>
  );
}
