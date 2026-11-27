import { hiringMailto, profile, socials, studioMailto } from "@/data/site";

export function Contact({ asPage = false }: { asPage?: boolean }) {
  const Heading = asPage ? "h1" : "h2";

  return (
    <section id="contact" className={asPage ? "pb-24 pt-14 sm:pt-24" : "section rule"}>
      <div className="container-x">
        <p className="label reveal">Contact</p>
        <Heading className="display reveal mt-5 text-[clamp(3rem,10vw,8.5rem)]">
          Let&apos;s <em>talk.</em>
        </Heading>
        <p className="lede reveal mt-6 max-w-xl">
          Hiring for a role, or need something built? Email is the fastest way to reach me. I usually reply within a day.
        </p>

        <div className="reveal mt-10 flex flex-wrap gap-3">
          <a href={hiringMailto} className="btn btn-primary">
            I&apos;m hiring <span className="arrow" aria-hidden="true">↗</span>
          </a>
          <a href={studioMailto} className="btn btn-ghost">
            I need a website or app <span className="arrow" aria-hidden="true">↗</span>
          </a>
        </div>

        <ul className="mt-16 border-t border-line">
          {socials.map((s) => {
            const external = s.url.startsWith("http");
            return (
              <li key={s.label} className="reveal border-b border-line">
                <a
                  href={s.url}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className="group flex items-center justify-between gap-4 py-5 sm:py-6"
                >
                  <span className="label w-24 shrink-0 sm:w-40">{s.label}</span>
                  <span className="min-w-0 flex-1 truncate text-lg transition-colors group-hover:text-accent sm:text-2xl">{s.handle}</span>
                  <span aria-hidden="true" className="text-faint transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg">↗</span>
                </a>
              </li>
            );
          })}
        </ul>

        <p className="mt-8 font-mono text-xs text-faint">
          {profile.location} · {profile.relocation} · Remote worldwide
        </p>
      </div>
    </section>
  );
}
