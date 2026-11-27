import Link from "next/link";
import type { CSSProperties } from "react";
import { profile, studio } from "@/data/site";

const delay = (i: number) => ({ "--i": i }) as CSSProperties;

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="hero-glow" aria-hidden="true" />
      <div className="container-x relative pb-16 pt-14 sm:pb-24 sm:pt-24">
        <div className="rise flex flex-wrap items-center gap-x-4 gap-y-2" style={delay(0)}>
          {profile.availability.open && (
            <span className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface px-3 py-1.5 text-xs text-muted">
              <span className="pulse" aria-hidden="true" />
              {profile.availability.label}
            </span>
          )}
          <span className="label">{profile.location}</span>
        </div>

        <h1 className="display rise mt-8 max-w-[17ch] text-[clamp(3rem,8.5vw,7.5rem)]" style={delay(1)}>
          {profile.shortName} builds <em>AI agents</em> and the products around them.
        </h1>

        <p className="lede rise mt-8 max-w-2xl" style={delay(2)}>
          {profile.role}. {profile.tagline}
        </p>

        {/* Two doors: hiring vs. freelance */}
        <div className="mt-14 grid gap-3 md:grid-cols-2">
          <Link
            href="/work"
            className="rise group relative flex flex-col justify-between gap-10 rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-line-strong sm:p-8"
            style={delay(3)}
          >
            <div className="flex items-start justify-between gap-4">
              <p className="label">For recruiters & hiring teams</p>
              <span aria-hidden="true" className="text-xl text-faint transition-transform group-hover:translate-x-1 group-hover:text-fg">→</span>
            </div>
            <div>
              <p className="display text-[clamp(2rem,3.4vw,2.75rem)]">Portfolio & resume</p>
              <p className="mt-2 text-sm text-muted">Experience, shipped projects and the stack I work in.</p>
            </div>
          </Link>

          <Link
            href="/studio"
            className="rise group relative flex flex-col justify-between gap-10 overflow-hidden rounded-2xl bg-accent p-6 text-accent-ink sm:p-8"
            style={delay(4)}
          >
            <div className="flex items-start justify-between gap-4">
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.08em] opacity-75">For businesses & founders</p>
              <span aria-hidden="true" className="text-xl transition-transform group-hover:translate-x-1">→</span>
            </div>
            <div>
              <p className="display text-[clamp(2rem,3.4vw,2.75rem)]">{studio.name}</p>
              <p className="mt-2 text-sm opacity-80">Websites, web apps, AI integrations and contract engineering.</p>
            </div>
          </Link>
        </div>

        <dl className="rise mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3" style={delay(5)}>
          {profile.stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse bg-bg p-6">
              <dt className="mt-2 text-sm text-muted">{s.label}</dt>
              <dd className="display text-5xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
