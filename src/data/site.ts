// Typed access to site.json. Edit content in site.json — this file only checks its shape.
import data from "./site.json";

export type Social = { label: string; url: string; handle: string };

export type ContactPreset = { label: string; message: string };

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
  seo: {
    /** Public site URL, e.g. "https://gladwinstudio.com". Leave "" to use Vercel's production domain. */
    url: string;
    region: string;
    /** ISO country code. */
    country: string;
    keywords: string[];
  };
  contact: {
    /** Display format, e.g. "+91 96775 31677". */
    phone: string;
    /** International format, digits only, e.g. "919677531677". */
    whatsapp: string;
    replyTime: string;
    greeting: string;
    presets: ContactPreset[];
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

export const { profile, seo, contact, experience, skills, education, certifications, projects, studio } = site;

// ── Contact links ─────────────────────────────────────
// Every link arrives pre-filled, so the visitor only has to fill the blanks and hit send.

export const whatsappLink = (text = "") =>
  `https://wa.me/${contact.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const telLink = `tel:+${contact.whatsapp}`;

export const mailtoLink = (subject: string, body: string) =>
  `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

export const studioMailto = mailtoLink(
  `Project enquiry — ${studio.name}`,
  "Hi Gladwin,\n\nName: \nBusiness / company: \nWhat I need: \nBudget (approx.): \nTimeline: \nBest number to reach me: \n\nThanks!",
);
export const hiringMailto = mailtoLink(
  "Role opportunity",
  "Hi Gladwin,\n\nName: \nCompany: \nRole: \nLocation / remote: \nLink to job description: \n\nThanks!",
);

export const whatsappIntro = whatsappLink("Hi Gladwin, I found you through your website. ");

/** Socials from site.json, with WhatsApp and phone added and the email link pre-filled. */
export const socials: Social[] = [
  { label: "WhatsApp", url: whatsappIntro, handle: contact.phone },
  { label: "Phone", url: telLink, handle: contact.phone },
  ...site.socials.map((s) => (s.url.startsWith("mailto:") ? { ...s, url: studioMailto } : s)),
];
