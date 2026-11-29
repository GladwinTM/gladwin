import type { Metadata } from "next";
import { Contact } from "@/components/Contact";
import { contact, studio } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Contact",
  path: "/contact",
  description: `Message ${studio.name} on WhatsApp (${contact.phone}), call or email about a website, an AI integration or a role. Replies within a day.`,
});

export default function ContactPage() {
  return <Contact asPage />;
}
