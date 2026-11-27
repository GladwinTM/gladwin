import type { CSSProperties } from "react";

type CardProject = {
  title: string;
  category: string;
  year: string;
  description: string;
  stack: string[];
  liveUrl: string;
  repoUrl?: string;
  color: string;
  image: string;
  eyebrow?: string;
};

export function ProjectCard({ project, large = false }: { project: CardProject; large?: boolean }) {
  const primaryUrl = project.liveUrl || project.repoUrl;

  return (
    <article className="card reveal group flex flex-col">
      <a
        href={primaryUrl || undefined}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${project.title} — open live project`}
        className={`card-media block ${large ? "aspect-[16/10]" : "aspect-[4/3]"}`}
      >
        {project.image ? (
          // eslint-disable-next-line @next/next/no-img-element -- arbitrary remote URLs from site.json
          <img src={project.image} alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
        ) : (
          <div className="card-swatch" style={{ "--swatch": project.color } as CSSProperties}>
            <div className="absolute inset-0 flex flex-col justify-between p-6 text-white sm:p-8">
              <span className="font-mono text-[0.7rem] uppercase tracking-[0.1em] text-white/70">{project.category}</span>
              <span className={`display ${large ? "text-[clamp(2.75rem,6vw,5.5rem)]" : "text-[clamp(2.25rem,4vw,3.5rem)]"}`}>
                {project.title}
              </span>
            </div>
          </div>
        )}
        <span
          aria-hidden="true"
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-black opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        >
          ↗
        </span>
      </a>

      <div className="mt-5 flex items-baseline justify-between gap-4">
        <h3 className="text-xl font-medium tracking-tight">{project.title}</h3>
        <span className="font-mono text-xs text-faint">
          {project.eyebrow ? `${project.eyebrow} · ` : ""}
          {project.year}
        </span>
      </div>
      <p className="mt-2 max-w-xl text-[0.95rem] leading-relaxed text-muted">{project.description}</p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.stack.map((s) => (
          <span key={s} className="chip">{s}</span>
        ))}
      </div>

      <div className="mt-5 flex gap-5 text-sm">
        {project.liveUrl && (
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="link-u">
            Live site ↗
          </a>
        )}
        {project.repoUrl && (
          <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="link-u text-muted hover:text-fg">
            Source code ↗
          </a>
        )}
      </div>
    </article>
  );
}
