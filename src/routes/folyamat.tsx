import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Check, Clock, LineChart, Wrench } from "lucide-react";

import { ArrowButton } from "@/components/site/arrow-button";
import { CtaSection } from "@/components/site/cta-section";
import { Eyebrow } from "@/components/site/eyebrow";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";

const OG_IMAGE =
  "https://vibe.filesafe.space/1797115214266089135/assets/f13b0636-30b3-466b-a1a0-eceb5969b11d.png";

export const Route = createFileRoute("/folyamat")({
  head: () => ({
    meta: [
      { title: "Hogyan dolgozunk — renovise építőipari marketing" },
      {
        name: "description",
        content:
          "A renovise 90 napos építőipari marketing terve: audit, rendszerépítés, kampányindítás, optimalizálás. Megtudod, mit kapsz hétről hétre és hogyan mérjük.",
      },
      { property: "og:title", content: "Hogyan dolgozunk — renovise" },
      {
        property: "og:description",
        content:
          "90 napos terv, mérhető lépések: mit kapsz az első héttől a stabil leadmennyiségig.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://renovise.hu/folyamat" },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:alt", content: "renovise — 90 napos építőipari marketing terv" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: OG_IMAGE },
      { name: "twitter:image:alt", content: "renovise — 90 napos építőipari marketing terv" },
    ],
    links: [{ rel: "canonical", href: "https://renovise.hu/folyamat" }],
  }),
  component: ProcessPage,
});

const PHASES = [
  {
    label: "1–2. hét",
    title: "Alapozás és audit",
    text: "Megnézzük, mi van most: hirdetési fiókok, weboldal, űrlapok, leadkezelés. Feltérképezzük, hol szivárog el a pénz, és mit érdemes először rendbe tenni.",
    items: [
      "Hozzáférés-kérés, fiók- és oldalaudit",
      "Konverziós mérés és események beállítása",
      "Prioritási lista, írásos összefoglaló",
    ],
  },
  {
    label: "3–6. hét",
    title: "Rendszerépítés",
    text: "Felépítjük azt, amire a hirdetés támaszkodik: oldal, landoló oldalak, űrlapok, CRM pipeline és az utánkövetés automatizmusai.",
    items: [
      "Weboldal vagy landoló oldalak",
      "Űrlap, értesítés, spam-szűrés",
      "CRM pipeline és automatizált utánkövetés",
    ],
  },
  {
    label: "7–12. hét",
    title: "Kampány és optimalizálás",
    text: "Élesítjük a Google- és Meta-kampányokat mérhető célokkal, majd hetente optimalizálunk: ami nem hoz ajánlatkérést, azt leállítjuk.",
    items: [
      "Kampánystruktúra szolgáltatásra és településre",
      "Kreatív-tesztelés munkafotókkal",
      "Heti riport, havi stratégia",
    ],
  },
];

const DELIVERABLES = [
  {
    icon: LineChart,
    title: "Riport, amit értesz",
    text: "Heti e-mail összefoglaló és havi élő riport: költés, ajánlatkérések, költség/lead, csatornánkénti bontás és a CRM-ből visszamért szerződések.",
  },
  {
    icon: Wrench,
    title: "Eszközök a te neveden",
    text: "A hirdetési fiókok, az oldal és a CRM a te tulajdonodban marad. Mi kezeljük őket, de bármikor át tudod venni — nincs zárolt rendszer.",
  },
  {
    icon: Clock,
    title: "Válasz egy munkanapon belül",
    text: "Nincs account manager lánc: azokkal beszélsz, akik a munkát végzik, egy közös csatornán. Sürgős esetben telefonon is elérsz minket.",
  },
];

const METRICS = [
  ["Ajánlatkérés", "Hány valós, elérhető elérhetőséggel rendelkező megkeresés jött."],
  ["Költség / lead", "Mennyibe került egy megkeresés csatornánként, nem csak összesítve."],
  ["Válaszidő", "Mennyi idő telik el az ajánlatkérés és az első válasz között."],
  ["Zárási arány", "A megkeresések hány százaléka lesz ajánlat, majd szerződés."],
];

const RULES = [
  {
    title: "Amit mi vállalunk",
    items: [
      "Tiszta mérés az első naptól",
      "Havi riport, érthető nyelven",
      "Kreatív és szövegírás a mi oldalunkon",
      "Kilépés hosszú szerződés nélkül",
    ],
  },
  {
    title: "Amit tőled kérünk",
    items: [
      "Hozzáférés a fiókokhoz",
      "Referenciaanyag: munkafotók, korábbi munkák",
      "Heti 30 perc egyeztetés",
      "Ajánlatkérésekre 1 munkanapon belüli válasz",
    ],
  },
];

function ProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="Hogyan dolgozunk"
        title={
          <>
            90 napos terv,
            <br />
            <span className="text-gradient-brand">mérhető lépések</span>
          </>
        }
        lead="Nincs 90 oldalas dokumentum és nincs találgatás. Az első három hónapban egy konkrét sorrendet követünk: először mérés, aztán rendszer, csak utána költés."
      >
        <div className="flex flex-wrap gap-3">
          <ArrowButton to="/kapcsolat" variant="primary">
            Visszahívást kérek
          </ArrowButton>
          <ArrowButton to="/szolgaltatasok" variant="outline">
            Szolgáltatások
          </ArrowButton>
        </div>
      </PageHero>

      {/* phases */}
      <section className="bg-background px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-4">
            {PHASES.map((phase, i) => (
              <Reveal key={phase.title} delay={i * 70}>
                <article className="grid gap-6 rounded-3xl border border-border bg-card/50 p-6 transition-colors duration-300 hover:border-primary/40 hover:bg-card/80 sm:p-9 lg:grid-cols-[0.35fr_0.65fr] lg:gap-10">
                  <div>
                    <p className="mono-label text-accent">{phase.label}</p>
                    <h2 className="mt-4 text-2xl leading-tight font-semibold text-foreground sm:text-3xl">
                      {phase.title}
                    </h2>
                  </div>
                  <div>
                    <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {phase.text}
                    </p>
                    <ul className="mt-5 flex flex-col gap-2.5">
                      {phase.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-foreground/80"
                        >
                          <Check className="mt-0.5 size-4 shrink-0 text-accent" strokeWidth={3} />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* deliverables */}
      <section className="border-y border-border bg-night px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <Eyebrow>Amit kapsz</Eyebrow>
            <h2 className="mt-6 max-w-xl text-4xl leading-[1.05] font-semibold text-foreground sm:text-5xl">
              Nem jelentéseket adunk, hanem átlátható rendszert
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {DELIVERABLES.map((item, i) => (
              <Reveal key={item.title} delay={i * 80}>
                <div className="h-full rounded-2xl border border-border bg-card/60 p-7 backdrop-blur">
                  <span className="grid size-11 place-items-center rounded-xl border border-border bg-background/60 text-accent">
                    <item.icon className="size-5" />
                  </span>
                  <h3 className="mt-6 text-lg font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {item.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* metrics */}
      <section className="bg-paper px-5 py-16 text-paper-foreground sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <Reveal>
            <Eyebrow tone="ink">Mérés</Eyebrow>
            <h2 className="mt-6 text-4xl leading-[1.05] font-semibold sm:text-5xl">
              Négy szám, amit együtt nézünk
            </h2>
            <p className="mt-5 max-w-sm text-base leading-relaxed text-ink-muted">
              A látogatottság és a lájk nem fizeti ki a kivitelezőt. Ezek a számok döntenek arról,
              hogy egy csatorna marad vagy leáll.
            </p>
          </Reveal>
          <div className="grid gap-px overflow-hidden rounded-3xl border border-hairline bg-hairline sm:grid-cols-2">
            {METRICS.map(([title, text], i) => (
              <Reveal key={title} delay={i * 60}>
                <div className="h-full bg-paper p-7">
                  <div className="flex items-center gap-2">
                    <ArrowUpRight className="size-4 text-brand-deep" />
                    <h3 className="text-base font-semibold">{title}</h3>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* rules */}
      <section className="bg-paper px-5 pb-20 text-paper-foreground sm:px-8 sm:pb-28">
        <div className="mx-auto max-w-7xl border-t border-hairline pt-16">
          <Reveal>
            <Eyebrow tone="ink">Együttműködés</Eyebrow>
            <h2 className="mt-6 max-w-xl text-4xl leading-[1.05] font-semibold sm:text-5xl">
              Tiszta keretek, mindkét oldalon
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            {RULES.map((block, i) => (
              <Reveal key={block.title} delay={i * 80}>
                <div className="h-full rounded-3xl border border-hairline bg-paper p-7 sm:p-9">
                  <h3 className="text-xl font-semibold">{block.title}</h3>
                  <ul className="mt-6 flex flex-col gap-3">
                    {block.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-ink-muted">
                        <Check className="mt-0.5 size-4 shrink-0 text-brand-deep" strokeWidth={3} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        title="Kezdjük egy 30 perces hívással"
        text="Kérj visszahívást, és egy munkanapon belül hívunk. Átnézzük a hirdetéseidet, az oldaladat és a leadkezelésedet — a végén kapsz egy listát arról, mit érdemes először rendbe tenni."
      />
    </>
  );
}
