// Typed access to site.json. Edit content in site.json — this file only checks its shape.
import data from "./site.json";

export type Social = { label: string; url: string; handle: string };

export type Project = {
  title: string;
  kind: string;
  category: string;
  year: string;
  description: string;
  stack: string[];
  liveUrl: string;
  repoUrl: string;
  /** Hex colour used for the card when there is no image. */
  color: string;
  /** Optional screenshot URL. Leave "" to use the colour card. */
  image: string;
  featured: boolean;
};

export type ClientProject = {
  title: string;
  client: string;
  category: string;
  year: string;
  description: string;
  stack: string[];
  liveUrl: string;
  color: string;
  image: string;
};

export type Site = {
  profile: {
    name: string;
    shortName: string;
    role: string;
    location: string;
    relocation: string;
    tagline: string;
    summary: string;
    bio: string[];
    availability: { open: boolean; label: string };
    email: string;
    resumeUrl: string;
    photo: string;
    stats: { value: string; label: string }[];
  };
  socials: Social[];
  experience: {
    company: string;
    role: string;
    location: string;
    period: string;
    product: string;
    url: string;
    highlights: string[];
  }[];
  skills: { group: string; items: string[] }[];
  education: { degree: string; school: string; period: string }[];
  certifications: string[];
  projects: Project[];
  studio: {
    name: string;
    headline: string;
    pitch: string;
    instagram: string;
    services: { title: string; description: string; deliverables: string[] }[];
    process: { step: string; description: string }[];
    clients: ClientProject[];
  };
};

// `satisfies` makes the build fail if site.json drifts from the shape above.
export const site = data satisfies Site as Site;

export const { profile, socials, experience, skills, education, certifications, projects, studio } = site;

export const studioMailto = `mailto:${profile.email}?subject=${encodeURIComponent(
  `Project enquiry — ${studio.name}`,
)}`;
export const hiringMailto = `mailto:${profile.email}?subject=${encodeURIComponent("Role opportunity")}`;
