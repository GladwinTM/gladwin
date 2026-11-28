import { studio, studioMailto } from "@/data/site";
import { ProjectCard } from "./ProjectCard";
import { WhatsAppButton, WhatsAppIcon } from "./WhatsApp";
import { ArrowLink, SectionHeader } from "./ui";

/**
 * Gladwin Studio. On the home page it renders as a contained band;
 * on /studio (`asPage`) it shows everything without the intro header.
 */
export function StudioSection({ asPage = false }: { asPage?: boolean }) {
  return (
    <section id="studio" className={asPage ? "pb-20 sm:pb-28" : "section rule"}>
      <div className="container-x">
        {!asPage && (
          <SectionHeader
            index="02"
            label={studio.name}
            title={<>Need a website or an <em>AI&nbsp;tool</em>?</>}
            intro={studio.headline + " " + studio.pitch}
            action={<ArrowLink href="/studio">Visit the studio</ArrowLink>}
          />
        )}

        {/* Services */}
        <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2">
          {studio.services.map((s, i) => (
            <div key={s.title} className="reveal flex flex-col bg-bg p-6 sm:p-8">
              <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-6 text-2xl font-medium tracking-tight">{s.title}</h3>
              <p className="mt-3 max-w-md leading-relaxed text-muted">{s.description}</p>
              <div className="mt-6 flex flex-wrap gap-1.5 pt-2">
                {s.deliverables.map((d) => <span key={d} className="chip">{d}</span>)}
              </div>
            </div>
          ))}
        </div>

        {/* Client work */}
        {studio.clients.length > 0 && (
          <div className="mt-24">
            <div className="reveal mb-10 flex items-end justify-between gap-6">
              <div>
                <p className="label">Client work</p>
                <h3 className="display mt-4 text-[clamp(2rem,4vw,3.25rem)]">Built for <em>clients</em></h3>
              </div>
            </div>
            <div className="grid gap-x-8 gap-y-16 md:grid-cols-2">
              {studio.clients.map((c) => (
                <ProjectCard key={c.title} project={{ ...c, eyebrow: c.client }} />
              ))}
            </div>
          </div>
        )}

        {/* Process */}
        <div className="mt-24">
          <p className="label reveal">How it works</p>
          <ol className="mt-8 grid gap-8 md:grid-cols-3">
            {studio.process.map((p, i) => (
              <li key={p.step} className="reveal border-t border-line-strong pt-6">
                <p className="font-mono text-xs text-faint">Step {i + 1}</p>
                <p className="display mt-3 text-4xl">{p.step}</p>
                <p className="mt-3 leading-relaxed text-muted">{p.description}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* CTA */}
        <div className="reveal mt-24 flex flex-col gap-8 rounded-2xl bg-accent p-8 text-accent-ink sm:p-12 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-[0.72rem] uppercase tracking-[0.08em] opacity-75">{studio.name}</p>
            <p className="display mt-4 max-w-xl text-[clamp(2.25rem,5vw,4rem)]">Have a project in mind? Let&apos;s scope it.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <WhatsAppButton preset="Enquire about rates" className="btn bg-accent-ink text-accent hover:opacity-90">
              <WhatsAppIcon className="h-[1.1rem] w-[1.1rem]" /> Get a quote on WhatsApp
            </WhatsAppButton>
            <a href={studioMailto} className="btn border border-current hover:opacity-80">
              Email the brief <span className="arrow" aria-hidden="true">↗</span>
            </a>
            <a href={studio.instagram} target="_blank" rel="noopener noreferrer" className="btn border border-current hover:opacity-80">
              Instagram
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
