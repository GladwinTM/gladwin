import { contact, hiringMailto, profile, socials, studioMailto, telLink } from "@/data/site";
import { WhatsAppButton, WhatsAppIcon } from "./WhatsApp";

const card = "group flex flex-col justify-between gap-8 rounded-2xl border p-6 transition-colors sm:p-7";

export function Contact({ asPage = false }: { asPage?: boolean }) {
  const Heading = asPage ? "h1" : "h2";
  // WhatsApp, phone and email get their own cards above, so the list shows the rest.
  const elsewhere = socials.filter((s) => !["WhatsApp", "Phone", "Email"].includes(s.label));

  return (
    <section id="contact" className={asPage ? "pb-24 pt-14 sm:pt-24" : "section rule"}>
      <div className="container-x">
        <p className="label reveal">Contact</p>
        <Heading className="display reveal mt-5 text-[clamp(3rem,10vw,8.5rem)]">
          Let&apos;s <em>talk.</em>
        </Heading>
        <p className="lede reveal mt-6 max-w-xl">
          Hiring for a role, or need something built? WhatsApp is the fastest way to reach me. Pick a topic, hit send, and I&apos;ll get back to you quickly.
        </p>

        {/* Quick contact */}
        <div className="reveal mt-10 grid gap-3 md:grid-cols-[1.4fr_1fr_1fr]">
          <WhatsAppButton className={`${card} border-transparent bg-wa text-[#04170e] hover:brightness-105`}>
            <span className="flex items-center justify-between">
              <WhatsAppIcon className="h-8 w-8" />
              <span className="rounded-full bg-black/10 px-2.5 py-1 font-mono text-[0.68rem] uppercase tracking-wider">Fastest</span>
            </span>
            <span>
              <span className="block font-mono text-[0.72rem] uppercase tracking-[0.08em] opacity-70">WhatsApp</span>
              <span className="mt-2 block text-2xl font-medium tracking-tight sm:text-3xl">Chat with me now</span>
              <span className="mt-1 block text-sm opacity-75">{contact.replyTime}</span>
            </span>
          </WhatsAppButton>

          <a href={telLink} className={`${card} border-line hover:border-fg`}>
            <span className="label">Call</span>
            <span>
              <span className="block text-xl font-medium tracking-tight transition-colors group-hover:text-accent sm:text-2xl">{contact.phone}</span>
              <span className="mt-1 block text-sm text-muted">Tap to call directly</span>
            </span>
          </a>

          <a href={studioMailto} className={`${card} border-line hover:border-fg`}>
            <span className="label">Email</span>
            <span>
              <span className="block truncate text-xl font-medium tracking-tight transition-colors group-hover:text-accent sm:text-2xl">{profile.email}</span>
              <span className="mt-1 block text-sm text-muted">Opens with a short brief to fill in</span>
            </span>
          </a>
        </div>

        {/* One-tap topics */}
        <div className="reveal mt-8">
          <p className="label">Or start with a topic</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {contact.presets.map((p) => (
              <WhatsAppButton key={p.label} preset={p.label} className="btn btn-ghost min-h-10 px-4 text-sm hover:!border-wa">
                <WhatsAppIcon className="h-4 w-4 text-wa" /> {p.label}
              </WhatsAppButton>
            ))}
            <a href={hiringMailto} className="btn btn-ghost min-h-10 px-4 text-sm">
              Email a role opportunity <span className="arrow" aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <ul className="mt-16 border-t border-line">
          {elsewhere.map((s) => {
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
