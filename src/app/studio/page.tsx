import type { Metadata } from "next";
import { PageIntro } from "@/components/ui";
import { StudioSection } from "@/components/Studio";
import { studio, studioMailto } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Websites & AI integration in Coimbatore",
  path: "/studio",
  description:
    "Business websites, web apps, online stores and AI integrations (chatbots, voice agents, automation) by Gladwin Studio, Coimbatore. For clients across India and worldwide.",
});

export default function StudioPage() {
  return (
    <>
      <PageIntro
        label={studio.name}
        title={<>Websites & AI tools, <em>built properly.</em></>}
        intro={`${studio.headline} ${studio.pitch}`}
        action={
          <a href={studioMailto} className="btn btn-primary">
            Start a project <span className="arrow" aria-hidden="true">↗</span>
          </a>
        }
      />
      <StudioSection asPage />
    </>
  );
}
