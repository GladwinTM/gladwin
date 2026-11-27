import { profile } from "@/data/site";

export function About() {
  return (
    <section className="pb-20 pt-14 sm:pb-28 sm:pt-24">
      <div className="container-x grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <div>
          <p className="label rise">About</p>
          <h1 className="display rise mt-5 text-[clamp(3rem,8vw,6.5rem)]">
            Engineer by trade, <em>builder</em> by habit.
          </h1>
          <div className="mt-10 max-w-xl space-y-6 text-lg leading-relaxed text-muted">
            {profile.bio.map((p) => <p key={p} className="reveal">{p}</p>)}
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              View resume <span className="arrow" aria-hidden="true">↗</span>
            </a>
            <a href={`mailto:${profile.email}`} className="btn btn-ghost">Email me</a>
          </div>
        </div>

        {profile.photo && (
          <figure className="rise relative aspect-[4/5] overflow-hidden rounded-2xl bg-surface lg:mt-10">
            {/* eslint-disable-next-line @next/next/no-img-element -- remote URL from site.json */}
            <img src={profile.photo} alt={`Portrait of ${profile.name}`} className="absolute inset-0 h-full w-full object-cover" />
            <figcaption className="absolute inset-x-0 bottom-0 flex justify-between bg-gradient-to-t from-black/70 to-transparent p-5 pt-16 font-mono text-xs text-white/80">
              <span>{profile.name}</span>
              <span>{profile.location}</span>
            </figcaption>
          </figure>
        )}
      </div>
    </section>
  );
}
