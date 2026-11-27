import { certifications, education, experience, profile, projects, skills } from "@/data/site";
import { ProjectCard } from "./ProjectCard";
import { ArrowLink, SectionHeader } from "./ui";

/** Projects grid. `featuredOnly` is used on the home page. */
export function ProjectsSection({ featuredOnly = false, asPage = false }: { featuredOnly?: boolean; asPage?: boolean }) {
  const list = featuredOnly ? projects.filter((p) => p.featured) : projects;

  return (
    <section id="work" className={asPage ? "pb-20 sm:pb-28" : "section"}>
      <div className="container-x">
        {!asPage && (
          <SectionHeader
            index="01"
            label="Portfolio"
            title={<>Selected <em>work</em></>}
            intro="Production systems I've built at work and products I've shipped on my own, from voice AI agents to full-stack commerce."
            action={<ArrowLink href="/work">Full portfolio</ArrowLink>}
          />
        )}
        <div className="grid gap-x-8 gap-y-16 md:grid-cols-2">
          {list.map((p, i) => (
            <div key={p.title} className={i === 0 ? "md:col-span-2" : undefined}>
              <ProjectCard project={{ ...p, eyebrow: p.kind }} large={i === 0} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ExperienceSection() {
  return (
    <section className="section rule">
      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="reveal">
          <p className="label">Experience</p>
          <h2 className="display h-section mt-5">Where I <em>work</em></h2>
          <p className="lede mt-6 max-w-md">{profile.summary}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              View resume <span className="arrow" aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div>
          <ol className="space-y-12">
            {experience.map((job) => (
              <li key={job.company + job.period} className="reveal border-t border-line pt-8">
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <h3 className="text-2xl font-medium tracking-tight">
                    {job.role} <span className="text-muted">· {job.company}</span>
                  </h3>
                  <span className="font-mono text-xs text-faint">{job.period}</span>
                </div>
                {job.product && (
                  <p className="mt-2 text-sm text-muted">
                    {job.url ? (
                      <a href={job.url} target="_blank" rel="noopener noreferrer" className="link-u text-fg">{job.product} ↗</a>
                    ) : job.product}
                    {" · "}{job.location}
                  </p>
                )}
                <ul className="mt-6 space-y-3">
                  {job.highlights.map((h) => (
                    <li key={h} className="flex gap-3 text-[0.95rem] leading-relaxed text-muted">
                      <span aria-hidden="true" className="mt-[0.6rem] h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {h}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>

          <div className="reveal mt-12 grid gap-8 border-t border-line pt-8 sm:grid-cols-2">
            <div>
              <p className="label">Education</p>
              {education.map((e) => (
                <div key={e.degree} className="mt-4">
                  <p className="font-medium">{e.degree}</p>
                  <p className="mt-1 text-sm text-muted">{e.school}</p>
                  <p className="mt-1 font-mono text-xs text-faint">{e.period}</p>
                </div>
              ))}
            </div>
            <div>
              <p className="label">Certifications</p>
              <ul className="mt-4 space-y-2">
                {certifications.map((c) => <li key={c} className="text-sm text-muted">{c}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SkillsSection() {
  return (
    <section className="section rule">
      <div className="container-x">
        <SectionHeader label="Toolkit" title={<>The <em>stack</em></>} />
        <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((g) => (
            <div key={g.group} className="bg-bg p-6 sm:p-8">
              <p className="label">{g.group}</p>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {g.items.map((s) => <span key={s} className="chip">{s}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
