// Server-only SEO helpers: canonical URL, per-page metadata and JSON-LD structured data.
import type { Metadata } from "next";
import { contact, experience, profile, seo, site, studio } from "@/data/site";

/** site.json `seo.url` → Vercel production domain → localhost. */
export const siteUrl = (
  seo.url ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")
).replace(/\/$/, "");

export const siteName = studio.name;

/** Metadata for one page: title, description, canonical URL and matching social cards. */
export function pageMeta({ title, description, path }: { title?: string; description: string; path: string }): Metadata {
  const ogTitle = title ? `${title} · ${siteName}` : `${siteName} — Websites & AI by ${profile.name}`;
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName,
      locale: "en_IN",
      url: path,
      title: ogTitle,
      description,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${siteName} — ${studio.headline}` }],
    },
    twitter: { card: "summary_large_image", title: ogTitle, description, images: ["/opengraph-image"] },
  };
}

/** Schema.org graph: the person and the studio, linked to each other. */
export function structuredData() {
  const personId = `${siteUrl}/#person`;
  const studioId = `${siteUrl}/#studio`;
  const sameAs = site.socials.map((s) => s.url).filter((u) => u.startsWith("http"));
  const address = {
    "@type": "PostalAddress",
    addressLocality: profile.location.split(",")[0].trim(),
    addressRegion: seo.region,
    addressCountry: seo.country,
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: siteName,
        alternateName: ["gladwinstudio", profile.name],
        publisher: { "@id": studioId },
        inLanguage: "en",
      },
      {
        "@type": "ProfessionalService",
        "@id": studioId,
        name: studio.name,
        url: `${siteUrl}/studio`,
        description: `${studio.headline} ${studio.pitch}`,
        founder: { "@id": personId },
        email: profile.email,
        telephone: `+${contact.whatsapp}`,
        address,
        areaServed: ["Coimbatore", "Tamil Nadu", "India", "Worldwide"],
        sameAs: [studio.instagram],
        logo: `${siteUrl}/icon.svg`,
        image: `${siteUrl}/opengraph-image`,
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Services",
          itemListElement: studio.services.map((s) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: s.title, description: s.description },
          })),
        },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: profile.name,
        url: siteUrl,
        jobTitle: profile.role,
        description: profile.summary,
        email: profile.email,
        address,
        worksFor: experience[0] ? { "@type": "Organization", name: experience[0].company } : undefined,
        sameAs,
      },
    ],
  };
}
