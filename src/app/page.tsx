import { Contact } from "@/components/Contact";
import { Hero } from "@/components/Hero";
import { ExperienceSection, ProjectsSection } from "@/components/Portfolio";
import { StudioSection } from "@/components/Studio";

export default function Home() {
  return (
    <>
      <Hero />
      <ProjectsSection featuredOnly />
      <ExperienceSection />
      <StudioSection />
      <Contact />
    </>
  );
}
