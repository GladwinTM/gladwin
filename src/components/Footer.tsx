import Link from "next/link";
import { profile, socials, studio } from "@/data/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line">
      <div className="container-x grid gap-10 py-12 sm:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="text-lg font-semibold tracking-tight">{profile.name}</p>
          <p className="mt-2 max-w-xs text-sm text-muted">
            {profile.role}. Founder of {studio.name}. {profile.location}, working worldwide.
          </p>
        </div>
        <div>
          <p className="label">Pages</p>
          <ul className="mt-4 space-y-2 text-sm">
            {[["/work", "Work"], ["/studio", studio.name], ["/about", "About"], ["/contact", "Contact"]].map(([href, label]) => (
              <li key={href}><Link href={href} className="link-u text-muted hover:text-fg">{label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="label">Elsewhere</p>
          <ul className="mt-4 space-y-2 text-sm">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.url} target={s.url.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="link-u text-muted hover:text-fg">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="container-x flex flex-col gap-2 border-t border-line py-6 text-xs text-faint sm:flex-row sm:justify-between">
        <p>© {year} {profile.name}</p>
        <p>Built with Next.js</p>
      </div>
    </footer>
  );
}
