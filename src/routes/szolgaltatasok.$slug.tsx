import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowUpRight, Check } from "lucide-react";

import { ArrowButton } from "@/components/site/arrow-button";
import { CtaSection } from "@/components/site/cta-section";
import { Eyebrow } from "@/components/site/eyebrow";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";
import { getGroup, getRelatedServices, getService } from "@/lib/services";

const OG_IMAGE =
  "https://vibe.filesafe.space/1797115214266089135/assets/f13b0636-30b3-466b-a1a0-eceb5969b11d.png";

const SITE = "https://renovise.hu";

export const Route = createFileRoute("/szolgaltatasok/$slug")({
  loader: ({ params }) => {
    if (!getService(params.slug)) throw notFound();
  },
  head: ({ params }) => {
    const service = getService(params.slug);
    const url = `${SITE}/szolgaltatasok/${params.slug}`;

    if (!service) {
      return {
        meta: [
          { title: "A keresett szolgáltatás nem található — renovise" },
          { name: "robots", content: "noindex" },
        ],
      };
    }

    return {
      meta: [
        { title: service.metaTitle },
        { name: "description", content: service.metaDescription },
        { property: "og:title", content: service.metaTitle },
        { property: "og:description", content: service.metaDescription },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
        { property: "og:image", content: OG_IMAGE },
        { property: "og:image:alt", content: `${service.name} — renovise` },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:image", content: OG_IMAGE },
        { name: "twitter:image:alt", content: `${service.name} — renovise` },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: service.name,
            description: service.metaDescription,
            serviceType: service.name,
            url,
            provider: {
              "@type": "Organization",
              name: "renovise",
              url: SITE,
            },
            areaServed: { "@type": "Country", name: "Magyarország" },
            audience: { "@type": "Audience", audienceType: "Építőipari vállalkozások" },
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: service.faq.map((item) => ({
              "@type": "Question",
              name: item.q,
              acceptedAnswer: { "@type": "Answer", text: item.a },
            })),
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Kezdőlap",
                item: `${SITE}/`,
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Szolgáltatások",
                item: `${SITE}/szolgaltatasok`,
              },
              {
                "@type": "ListItem",
                position: 3,
                name: service.name,
                item: url,
              },
            ],
          }),
        },
      ],
    };
  },
  component: ServicePage,
});

function ServicePage() {
  const { slug } = Route.useParams();
  const service = getService(slug);

  if (!service) return null;

  const group = getGroup(service.group);
  const related = getRelatedServices(slug);

  return (
    <>
      <PageHero
        eyebrow={group ? `${group.shortLabel} · ${service.name}` : service.name}
        breadcrumb={[{ label: "Szolgáltatások", to: "/szolgaltatasok" }, { label: service.name }]}
        title={
          <>
            {service.title}
            <br />
            <span className="text-gradient-brand">{service.accent}</span>
          </>
        }
        lead={service.lead}
      >
        <div className="flex flex-wrap gap-3">
          <ArrowButton to="/kapcsolat" variant="primary">
            Visszahívást kérek
          </ArrowButton>
          <ArrowButton to="/szolgaltatasok" variant="outline">
            Összes szolgáltatás
          </ArrowButton>
        </div>
      </PageHero>

      {/* problems */}
      <section className="bg-paper px-5 py-20 text-paper-foreground sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <Reveal className="lg:sticky lg:top-28 lg:self-start">
              <Eyebrow tone="ink">Amit megoldunk</Eyebrow>
              <h2 className="mt-6 text-3xl leading-[1.08] font-semibold sm:text-4xl">
                {service.problemsTitle}
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-muted">
                {service.problemsLead}
              </p>
            </Reveal>

            <div className="flex flex-col gap-4">
              {service.problems.map((problem, i) => (
                <Reveal key={problem.title} delay={i * 70}>
                  <div className="rounded-2xl border border-hairline bg-paper p-6 sm:p-7">
                    <span className="mono-label text-brand-deep">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-3 text-lg font-semibold">{problem.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">{problem.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* what's included */}
      <section className="relative overflow-hidden border-y border-border bg-night px-5 py-20 sm:px-8 sm:py-24">
        <div className="pointer-events-none absolute inset-0 dot-grid opacity-20" />
        <div className="relative mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
            <Reveal className="lg:sticky lg:top-28 lg:self-start">
              <Eyebrow>Mit tartalmaz</Eyebrow>
              <h2 className="mt-6 text-3xl leading-[1.08] font-semibold text-foreground sm:text-4xl">
                {service.includesTitle}
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
                {service.includesLead}
              </p>
              <div className="mt-8">
                <ArrowButton to="/kapcsolat" variant="primary">
                  Kérek egy ajánlatot
                </ArrowButton>
              </div>
            </Reveal>

            <ul className="grid gap-3 sm:grid-cols-2">
              {service.includes.map((item, i) => (
                <Reveal key={item} delay={i * 40} as="li">
                  <div className="flex h-full items-start gap-3 rounded-xl border border-border bg-card/50 p-4">
                    <Check className="mt-0.5 size-4 shrink-0 text-accent" strokeWidth={3} />
                    <span className="text-sm leading-relaxed text-foreground/85">{item}</span>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* process */}
      <section className="bg-background px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <Reveal className="max-w-2xl">
            <Eyebrow>Hogyan dolgozunk</Eyebrow>
            <h2 className="mt-6 text-3xl leading-[1.08] font-semibold text-foreground sm:text-4xl">
              {service.processTitle}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {service.processLead}
            </p>
          </Reveal>

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {service.process.map((step, i) => (
              <Reveal key={step.n} delay={i * 70}>
                <div className="h-full rounded-2xl border border-border bg-card/50 p-6 transition-colors duration-300 hover:border-primary/40 hover:bg-card/80 sm:p-7">
                  <span className="font-display text-2xl font-semibold text-primary/70">
                    {step.n}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-foreground">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* faq */}
      <section className="bg-paper px-5 py-20 text-paper-foreground sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <Eyebrow tone="ink">GYIK</Eyebrow>
            <h2 className="mt-6 text-3xl leading-[1.08] font-semibold sm:text-4xl">
              Kérdések, válaszok
            </h2>
            <p className="mt-5 max-w-sm text-base leading-relaxed text-ink-muted">
              Ha valamire nem találsz választ, írj — egy munkanapon belül válaszolunk.
            </p>
            <div className="mt-7">
              <ArrowButton to="/kapcsolat" variant="ink">
                Írj nekünk
              </ArrowButton>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <FaqAccordion items={service.faq} />
          </Reveal>
        </div>
      </section>

      {/* related */}
      <section className="bg-background px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <Reveal className="max-w-2xl">
            <Eyebrow>Kapcsolódó</Eyebrow>
            <h2 className="mt-6 text-3xl leading-[1.08] font-semibold text-foreground sm:text-4xl">
              Ami ehhez kapcsolódik
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Egy rendszerben működik igazán: a hirdetés, az oldal és az utánkövetés egymásra épül.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {related.map((item, i) => (
              <Reveal key={item.slug} delay={i * 70}>
                <Link
                  to="/szolgaltatasok/$slug"
                  params={{ slug: item.slug }}
                  className="group flex h-full flex-col rounded-2xl border border-border bg-card/50 p-6 transition-colors duration-300 hover:border-primary/40 hover:bg-card/80"
                >
                  <span className="grid size-10 place-items-center rounded-xl border border-border bg-background/60 text-accent">
                    <item.icon className="size-5" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-foreground">{item.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {item.cardText}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                    Részletek
                    <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
