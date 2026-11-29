import type { Metadata } from "next";
import { About } from "@/components/About";
import { SkillsSection } from "@/components/Portfolio";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "About Gladwin TM",
  path: "/about",
  description:
    "Gladwin TM is an AI and full-stack engineer in Coimbatore who builds production voice AI agents, and the founder of Gladwin Studio.",
});

export default function AboutPage() {
  return (
    <>
      <About />
      <SkillsSection />
    </>
  );
}
