import { createFileRoute } from "@tanstack/react-router";
import {
  Check,
  ClipboardList,
  Database,
  Filter,
  Mail,
  Megaphone,
  MonitorSmartphone,
  Search,
  Target,
  Workflow,
} from "lucide-react";

import { ArrowButton } from "@/components/site/arrow-button";
import { CtaSection } from "@/components/site/cta-section";
import { Eyebrow } from "@/components/site/eyebrow";
import { FaqAccordion, type FaqItem } from "@/components/site/faq-accordion";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";

const OG_IMAGE =
  "https://vibe.filesafe.space/1797115214266089135/assets/f13b0636-30b3-466b-a1a0-eceb5969b11d.png";

export const Route = createFileRoute("/szolgaltatasok")({
  head: () => ({
    meta: [
      { title: "Szolgáltatások — renovise építőipari marketing" },
      {
        name: "description",
        content:
          "Google- és Facebook-hirdetéskezelés, weboldal, funnel, űrlapok, CRM, automatizálás és email marketing építőipari cégeknek.",
      },
      { property: "og:title", content: "Szolgáltatások — renovise" },
      {
        property: "og:description",
        content:
          "A teljes építőipari marketingrendszer: láthatóság, konverzió és utánkövetés egy csapattól.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://renovise.hu/szolgaltatasok" },
      { property: "og:image", content: OG_IMAGE },
      {
        property: "og:image:alt",
        content: "renovise szolgáltatások — építőipari marketingrendszer",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: OG_IMAGE },
      {
        name: "twitter:image:alt",
        content: "renovise szolgáltatások — építőipari marketingrendszer",
      },
    ],
    links: [{ rel: "canonical", href: "https://renovise.hu/szolgaltatasok" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQ.map((item) => ({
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
          "@type": "ItemList",
          name: "Építőipari marketing szolgáltatások",
          itemListElement: GROUPS.flatMap((group) => group.items).map((item, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": "Service",
              name: item.title,
              description: item.text,
              serviceType: item.title,
              provider: {
                "@type": "Organization",
                name: "renovise",
                url: "https://renovise.hu",
              },
              areaServed: { "@type": "Country", name: "Magyarország" },
            },
          })),
        }),
      },
    ],
  }),
  component: ServicesPage,
});

const GROUPS = [
  {
    label: "01 · Láthatóság",
    title: "Hogy megtaláljanak, amikor keresnek",
    text: "Az építőipari vásárló akkor dönt, amikor épp felújít. A mi dolgunk, hogy pont akkor legyél ott a találati listán és a hírfolyamban.",
    items: [
      {
        icon: Search,
        title: "Google hirdetéskezelés",
        text: "Keresési kampányok szolgáltatásra és településre bontva, Performance Max kiegészítéssel. Negatív kulcsszó-lista, hívás-kiterjesztés, útvonal-mérés.",
        bullets: [
          "Kulcsszó- és versenytárs-kutatás",
          "Település-szintű célzás",
          "Heti riport, havi stratégia",
        ],
      },
      {
        icon: Megaphone,
        title: "Facebook & Instagram hirdetés",
        text: "Munkafotókból és referenciákból épített kreatívok, lead-űrlapokkal. Előtte-utána tartalmak, amik megállítják a görgetést.",
        bullets: [
          "Kreatív-gyártás és tesztelés",
          "Lead-űrlap vagy landing page",
          "Retargeting a weboldal látogatóira",
        ],
      },
      {
        icon: MonitorSmartphone,
        title: "Weboldal készítés",
        text: "Gyors, mobil-first oldal, ami 3 másodperc alatt betölt, referenciát mutat és minden szekcióban ajánlatot kér.",
        bullets: [
          "Építőipari referenciastruktúra",
          "Technikai SEO alapok",
          "Ajánlatkérő űrlap és hívásgomb",
        ],
      },
    ],
  },
  {
    label: "02 · Konverzió",
    title: "Hogy a látogatóból ajánlatkérés legyen",
    text: "A hirdetési pénz a rossz oldalon vész el. Egy ajánlat, egy oldal, egy gomb — és minden lépés mérve.",
    items: [
      {
        icon: Filter,
        title: "Funnel & landing page",
        text: "Szolgáltatás-specifikus landoló oldalak: tetőcsere, homlokzat, generálkivitelezés. Mindegyik saját üzenettel és saját űrlappal.",
        bullets: [
          "Szolgáltatásonként külön oldal",
          "A/B tesztelt ajánlat-blokkok",
          "Konverziós mérés beállítva",
        ],
      },
      {
        icon: ClipboardList,
        title: "Űrlapok & lead capture",
        text: "Rövid, okos űrlapok: munkatípus, helyszín, időzítés, büdzsé. Azonnali értesítés a csapatnak, spam-szűréssel.",
        bullets: [
          "Automatikus e-mail és SMS",
          "Forrás- és kampány-követés",
          "Spam- és duplikáció-szűrés",
        ],
      },
      {
        icon: Mail,
        title: "Email marketing",
        text: "A meg nem nyert ajánlatok aranybánya. Szezonális kampányok, referencia-hírlevél és újraaktiváló sorozatok.",
        bullets: [
          "Automatizált üdvözlő sorozat",
          "Szezonális ajánlat-kampányok",
          "Korábbi ügyfelek újraaktiválása",
        ],
      },
    ],
  },
  {
    label: "03 · Rendszer",
    title: "Hogy egy ajánlatkérés se hűljön ki",
    text: "Az építőiparban a leggyorsabb válaszadó nyer. A rendszer addig dolgozik, amíg valaki fel nem veszi a telefont.",
    items: [
      {
        icon: Database,
        title: "CRM rendszer",
        text: "Ajánlatkérés → ajánlat → egyeztetés → szerződés pipeline. Minden lead egy helyen, felelőssel és határidővel.",
        bullets: [
          "Építőiparra szabott pipeline",
          "Ajánlat- és dokumentumkezelés",
          "Csapat- és teljesítmény-riportok",
        ],
      },
      {
        icon: Workflow,
        title: "Automatizálás",
        text: "Automatikus emlékeztetők, visszahívás-sorozatok, ajánlat-utánkövetés. Nem felejtünk el senkit.",
        bullets: [
          "Többcsatornás utánkövetés",
          "Feladat- és emlékeztető-logika",
          "Integráció a meglévő eszközökkel",
        ],
      },
      {
        icon: Target,
        title: "Marketing stratégia",
        text: "Negyedéves terv: melyik szolgáltatásra, melyik településen, mekkora büdzsével érdemes menni.",
        bullets: [
          "Pozicionálás és üzenet",
          "Büdzsé-allokáció csatornánként",
          "Negyedéves célok és KPI-ok",
        ],
      },
    ],
  },
];

const PACKAGES = [
  {
    name: "Rendszerépítés",
    price: "Projekt alapú",
    text: "Weboldal, funnel, űrlapok, CRM és automatizmusok.",
    items: [
      "Weboldal és landoló oldalak",
      "Funnel és űrlap-rendszer",
      "CRM beállítás és migráció",
      "Automatizált utánkövetés",
      "Mérés és konverzió-követés",
    ],
    cta: "Ajánlatot kérek",
    featured: true,
  },
  {
    name: "Havi marketing",
    price: "Fix havidíj",
    text: "Kampánykezelés, kreatív, riport, optimalizálás.",
    items: [
      "Google- és Meta-kampányok",
      "Kreatív-gyártás és tesztelés",
      "Heti riport, havi stratégia",
      "Folyamatos optimalizálás",
      "Dedikált kapcsolattartó",
    ],
    cta: "Beszéljünk",
    featured: false,
  },
];

const FAQ: FaqItem[] = [
  {
    q: "Csak hirdetéskezelést is vállaltok?",
    a: "Igen, de csak akkor, ha a weboldal és a leadkezelés már elbírja a forgalmat. Ha nem, előbb azt tesszük rendbe — különben a hirdetési büdzsé a rossz oldalon ég el.",
  },
  {
    q: "Ki írja a hirdetési szövegeket és készíti a kreatívokat?",
    a: "Mi. Építőipari kreatívokat készítünk: munkafotók, előtte-utána összeállítások, referencia-videók. Ha van saját fotósotok, az anyagot beépítjük.",
  },
  {
    q: "Átveszitek a meglévő Google Ads fiókunkat?",
    a: "Igen, hozzáférés-kéréssel, a korábbi historikus adatok megtartásával. Nem indítunk mindent nulláról, ha van értékes előzmény.",
  },
  {
    q: "Milyen riportot kapunk?",
    a: "Heti e-mail összefoglaló és havi élő riport: költés, ajánlatkérések, költség/lead, csatornánkénti bontás és a CRM-ből visszamért szerződések.",
  },
];

function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Szolgáltatások"
        title={
          <>
            A teljes építőipari
            <br />
            <span className="text-gradient-brand">marketingrendszer</span>
          </>
        }
        lead="Három réteg, egymásra építve: láthatóság, konverzió és utánkövetés. Nem különálló szolgáltatások — egy gépezet, aminek a végén szerződés van."
      >
        <div className="flex flex-wrap gap-3">
          <ArrowButton to="/kapcsolat" variant="primary">
            Ajánlatot kérek
          </ArrowButton>
          <ArrowButton to="/folyamat" variant="outline">
            Hogyan dolgozunk
          </ArrowButton>
        </div>
      </PageHero>

      {GROUPS.map((group, gi) => (
        <section
          key={group.label}
          className={
            gi % 2 === 0
              ? "bg-background px-5 py-20 sm:px-8 sm:py-24"
              : "border-y border-border bg-night px-5 py-20 sm:px-8 sm:py-24"
          }
        >
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
              <Reveal className="lg:sticky lg:top-28">
                <p className="mono-label text-accent">{group.label}</p>
                <h2 className="mt-5 text-3xl leading-[1.08] font-semibold text-foreground sm:text-4xl">
                  {group.title}
                </h2>
                <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
                  {group.text}
                </p>
              </Reveal>

              <div className="flex flex-col gap-4">
                {group.items.map((item, i) => (
                  <Reveal key={item.title} delay={i * 70}>
                    <article className="group rounded-2xl border border-border bg-card/50 p-6 transition-colors duration-300 hover:border-primary/40 hover:bg-card/80 sm:p-8">
                      <div className="flex items-start gap-4">
                        <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-border bg-background/60 text-accent">
                          <item.icon className="size-5" />
                        </span>
                        <div className="min-w-0">
                          <h3 className="text-xl leading-snug font-semibold text-foreground sm:text-2xl">
                            {item.title}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                            {item.text}
                          </p>
                          <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                            {item.bullets.map((b) => (
                              <li
                                key={b}
                                className="inline-flex items-center gap-2 text-xs text-foreground/75"
                              >
                                <Check className="size-3.5 shrink-0 text-accent" strokeWidth={3} />
                                {b}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* packages */}
      <section className="bg-paper px-5 py-20 text-paper-foreground sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <Reveal>
              <Eyebrow tone="ink">Együttműködés</Eyebrow>
              <h2 className="mt-6 text-4xl leading-[1.05] font-semibold sm:text-5xl">
                Hogyan indulunk el
              </h2>
              <p className="mt-5 text-base leading-relaxed text-ink-muted">
                Nincs 12 hónapos elköteleződés. A rendszerépítés fix árú projekt, a havi marketing
                pedig addig fut, amíg hozza a számokat.
              </p>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {PACKAGES.map((pkg, i) => (
              <Reveal key={pkg.name} delay={i * 80}>
                <div
                  className={
                    pkg.featured
                      ? "relative flex h-full flex-col overflow-hidden rounded-3xl border border-primary/30 bg-night p-7 text-foreground shadow-[var(--shadow-elegant)] sm:p-9"
                      : "relative flex h-full flex-col rounded-3xl border border-hairline bg-paper p-7 sm:p-9"
                  }
                >
                  {pkg.featured ? (
                    <div className="pointer-events-none absolute inset-0 aurora opacity-30" />
                  ) : null}
                  <div className="relative flex flex-1 flex-col">
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={
                          pkg.featured ? "mono-label text-accent" : "mono-label text-ink-muted"
                        }
                      >
                        {String(i + 1).padStart(2, "0")} · Csomag
                      </span>
                      {pkg.featured ? (
                        <span className="mono-label inline-flex w-fit rounded-full bg-primary px-2.5 py-1 text-primary-foreground">
                          Legnépszerűbb
                        </span>
                      ) : null}
                    </div>

                    <h3
                      className={
                        pkg.featured
                          ? "mt-5 text-3xl leading-[1.05] font-semibold tracking-tight text-foreground sm:text-4xl"
                          : "mt-5 text-3xl leading-[1.05] font-semibold tracking-tight text-paper-foreground sm:text-4xl"
                      }
                    >
                      {pkg.name}
                    </h3>

                    <p
                      className={
                        pkg.featured
                          ? "mt-3 text-sm font-normal text-muted-foreground"
                          : "mt-3 text-sm font-normal text-ink-muted"
                      }
                    >
                      {pkg.price}
                    </p>

                    <p
                      className={
                        pkg.featured
                          ? "mt-4 text-sm leading-relaxed text-muted-foreground"
                          : "mt-4 text-sm leading-relaxed text-ink-muted"
                      }
                    >
                      {pkg.text}
                    </p>

                    <ul
                      className={
                        pkg.featured
                          ? "mt-6 flex flex-1 flex-col gap-2.5 border-t border-border pt-6"
                          : "mt-6 flex flex-1 flex-col gap-2.5 border-t border-hairline pt-6"
                      }
                    >
                      {pkg.items.map((item) => (
                        <li
                          key={item}
                          className={
                            pkg.featured
                              ? "flex items-start gap-2.5 text-sm text-foreground/85"
                              : "flex items-start gap-2.5 text-sm text-paper-foreground/85"
                          }
                        >
                          <Check className="mt-0.5 size-4 shrink-0 text-accent" strokeWidth={3} />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-7">
                      <ArrowButton
                        to="/kapcsolat"
                        variant={pkg.featured ? "primary" : "ink"}
                        className="w-full"
                      >
                        {pkg.cta}
                      </ArrowButton>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper px-5 pb-20 text-paper-foreground sm:px-8 sm:pb-28">
        <div className="mx-auto grid max-w-7xl gap-12 border-t border-hairline pt-16 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <Eyebrow tone="ink">GYIK</Eyebrow>
            <h2 className="mt-6 text-4xl leading-[1.05] font-semibold sm:text-5xl">
              Részletek, mielőtt döntenél
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <FaqAccordion items={FAQ} />
          </Reveal>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
