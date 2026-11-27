import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

export function SectionHeader({
  index,
  label,
  title,
  intro,
  action,
}: {
  index?: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="reveal mb-12 grid gap-6 sm:mb-16 lg:grid-cols-[1fr_auto] lg:items-end">
      <div className="max-w-3xl">
        <p className="label flex items-center gap-3">
          {index && <span className="text-accent">{index}</span>}
          {label}
        </p>
        <h2 className="display h-section mt-5">{title}</h2>
        {intro && <p className="lede mt-6 max-w-2xl">{intro}</p>}
      </div>
      {action}
    </div>
  );
}

export function ExternalLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  const external = href.startsWith("http");
  return (
    <a href={href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined} className={className}>
      {children}
    </a>
  );
}

export function ArrowLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="btn btn-ghost self-start lg:self-end">
      {children} <span className="arrow" aria-hidden="true">→</span>
    </Link>
  );
}

export function PageIntro({ label, title, intro, action }: { label: string; title: ReactNode; intro?: ReactNode; action?: ReactNode }) {
  return (
    <section className="container-x pb-16 pt-14 sm:pb-20 sm:pt-24">
      <p className="label rise">{label}</p>
      <h1 className="display rise mt-5 max-w-[16ch] text-[clamp(3rem,8vw,6.5rem)]" style={{ "--i": 1 } as CSSProperties}>{title}</h1>
      {intro && <p className="lede rise mt-8 max-w-2xl" style={{ "--i": 2 } as CSSProperties}>{intro}</p>}
      {action && <div className="rise mt-10" style={{ "--i": 3 } as CSSProperties}>{action}</div>}
    </section>
  );
}
