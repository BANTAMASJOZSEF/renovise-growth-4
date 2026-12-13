import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Eyebrow } from "./eyebrow";
import { Reveal } from "./reveal";

export type PageHeroCrumb = { label: string; to?: "/szolgaltatasok" };

export function PageHero({
  eyebrow,
  title,
  lead,
  breadcrumb,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  lead: string;
  breadcrumb?: PageHeroCrumb[];
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-night pt-32 pb-16 sm:pt-40 sm:pb-20">
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "var(--gradient-hero)" }}
      />
      <div className="pointer-events-none absolute inset-0 dot-grid opacity-20" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-linear-to-b from-transparent to-background" />
      <div className="relative shell">
        {breadcrumb?.length ? (
          <Reveal>
            <nav
              aria-label="Morzsamenü"
              className="mb-7 flex flex-wrap items-center gap-2 text-xs text-muted-foreground"
            >
              {breadcrumb.map((crumb, i) => (
                <span key={crumb.label} className="inline-flex items-center gap-2">
                  {i > 0 ? <span className="text-muted-foreground/40">/</span> : null}
                  {crumb.to ? (
                    <Link
                      to={crumb.to}
                      className="transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-foreground/75">{crumb.label}</span>
                  )}
                </span>
              ))}
            </nav>
          </Reveal>
        ) : null}
        <Reveal>
          <Eyebrow>{eyebrow}</Eyebrow>
        </Reveal>
        <Reveal delay={80}>
          <h1 className="mt-7 max-w-3xl text-[2.4rem] leading-[1.03] font-semibold text-foreground sm:text-5xl lg:text-6xl">
            {title}
          </h1>
        </Reveal>
        <Reveal delay={160}>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {lead}
          </p>
        </Reveal>
        {children ? (
          <Reveal delay={240}>
            <div className="mt-9">{children}</div>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
