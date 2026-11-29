import { Contact } from "@/components/Contact";
import { pageMeta } from "@/lib/seo";
import { Hero } from "@/components/Hero";
import { ExperienceSection, ProjectsSection } from "@/components/Portfolio";
import { StudioSection } from "@/components/Studio";

export const metadata = pageMeta({
  path: "/",
  description:
    "Gladwin Studio builds business websites, web apps and AI integrations like chatbots and voice agents. Run by Gladwin TM, AI engineer in Coimbatore, India.",
});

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
