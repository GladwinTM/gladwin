import type { Metadata } from "next";
import { PageIntro } from "@/components/ui";
import { StudioSection } from "@/components/Studio";
import { studio, studioMailto } from "@/data/site";

export const metadata: Metadata = {
  title: studio.name,
  description: studio.headline,
};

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
