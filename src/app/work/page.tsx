import type { Metadata } from "next";
import { PageIntro } from "@/components/ui";
import { ExperienceSection, ProjectsSection, SkillsSection } from "@/components/Portfolio";
import { profile } from "@/data/site";

export const metadata: Metadata = {
  title: "Work",
  description: `Projects, experience and skills of ${profile.name}, ${profile.role}.`,
};

export default function WorkPage() {
  return (
    <>
      <PageIntro
        label="Portfolio"
        title={<>Work I&apos;ve <em>shipped</em></>}
        intro={profile.summary}
        action={
          <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            View resume <span className="arrow" aria-hidden="true">↗</span>
          </a>
        }
      />
      <ProjectsSection asPage />
      <ExperienceSection />
      <SkillsSection />
    </>
  );
}
