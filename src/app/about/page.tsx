import type { Metadata } from "next";
import { About } from "@/components/About";
import { SkillsSection } from "@/components/Portfolio";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <About />
      <SkillsSection />
    </>
  );
}
