import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowUpRight,
  ClipboardList,
  Database,
  Filter,
  Mail,
  Megaphone,
  MonitorSmartphone,
  Search,
  ShieldCheck,
  Target,
  Workflow,
} from "lucide-react";

import { ArrowButton } from "@/components/site/arrow-button";
import { CtaSection } from "@/components/site/cta-section";
import { Eyebrow } from "@/components/site/eyebrow";
import { FaqAccordion, type FaqItem } from "@/components/site/faq-accordion";
import { HeroPanel } from "@/components/site/hero-panel";
import { Reveal } from "@/components/site/reveal";

const OG_IMAGE =
  "https://vibe.filesafe.space/1797115214266089135/assets/f13b0636-30b3-466b-a1a0-eceb5969b11d.png";

const FAQ: FaqItem[] = [
  {
    q: "Mennyi idő alatt látszik eredmény?",
    a: "Az első ajánlatkérések általában 2–3 héten belül megjelennek, a stabil, kiszámítható leadmennyiség 8–12 hét. A weboldal- és funnel-építés ezt előzi meg, mert a hirdetés csak olyan jó, amilyen oldalra küldjük.",
  },
  {
    q: "Mekkora a minimális havi büdzsé?",
    a: "Építőiparban a hirdetési költés jellemzően 300 000 Ft-tól indul, az ügynökségi díj ettől független, fix összeg. A visszahívás után pontos számot adunk arra, mennyi leadre számíthatsz adott büdzsénél.",
  },
  {
    q: "Miért nincs esettanulmány az oldalon?",
    a: "Mert még nincs mögöttük valós ügyfél. A renovise új ügynökség: nem más cégek eredményeit tesszük a saját oldalunkra, és nem találunk ki számokat. Az első projektek után, az ügyfelek hozzájárulásával tesszük ki a valós adatokat.",
  },
  {
    q: "Kisvállalkozással is dolgoztok?",
    a: "Igen. Elsősorban 5–50 fős kivitelező, tetőfedő, nyílászáró- vagy felújító cégekkel szeretnénk dolgozni. A rendszert a cég méretéhez szabjuk, nem fordítva.",
  },
  {
    q: "Nekünk már van weboldalunk. Át kell építeni?",
    a: "Nem feltétlenül. Ha a jelenlegi oldal gyors, mobilbarát és van rajta tiszta ajánlatkérő útvonal, akkor a hirdetést és a funnelt arra építjük. Ha nem, megmutatjuk, mi az a 3 dolog, ami a legtöbb leadet viszi el.",
  },
  {
    q: "Milyen CRM-et használtok?",
    a: "Építőiparra szabott CRM-rendszert állítunk be: ajánlatkérés → ajánlat → egyeztetés → szerződés pipeline, emlékeztetőkkel és automatizált utánkövetéssel. Meglévő rendszeredhez is tudunk kapcsolódni.",
  },
  {
    q: "Van hosszú távú szerződés?",
    a: "Nincs 12 hónapos elköteleződés. 3 hónapos induló időszakkal dolgozunk, utána havi díjas együttműködés — ha az eredmények nem győznek meg, bármikor kiléphetsz.",
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "renovise — Építőipari marketing ügynökség" },
      {
        name: "description",
        content:
          "Építőipari cégeknek építünk marketingrendszert: Google- és Facebook-hirdetés, weboldal, funnel, CRM és automatizált utánkövetés. Mérhető ajánlatkérések.",
      },
      { property: "og:title", content: "renovise — Több megkeresés, kevesebb elveszett ajánlat" },
      {
        property: "og:description",
        content:
          "Marketing, weboldal, funnel, CRM és automatizálás építőipari cégeknek — egy rendszerben, mérhetően.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://renovise.hu/" },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:alt", content: "renovise — építőipari marketing ügynökség" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: OG_IMAGE },
      { name: "twitter:image:alt", content: "renovise — építőipari marketing ügynökség" },
    ],
    links: [{ rel: "canonical", href: "https://renovise.hu/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          name: "renovise",
          description:
            "Építőipari cégek marketing ügynöksége: Google- és Facebook-hirdetés, weboldal, funnel, CRM és automatizált utánkövetés.",
          areaServed: "HU",
          email: "hello@renovise.hu",
          knowsAbout: [
            "Építőipari marketing",
            "Google Ads",
            "Facebook Ads",
            "Marketing automatizálás",
            "CRM",
            "Konverzióoptimalizálás",
          ],
          audience: {
            "@type": "Audience",
            audienceType: "Építőipari vállalkozások",
          },
        }),
      },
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
    ],
  }),
  component: HomePage,
});

const SERVICES = [
  {
    icon: Target,
    title: "Marketing stratégia",
    text: "Pozicionálás, célpiac és üzenet építőipari cégeknek. 90 napos terv, nem 90 oldalas dokumentum.",
  },
  {
    icon: Search,
    title: "Google hirdetéskezelés",
    text: "Keresési és Performance Max kampányok, település- és szolgáltatás-szintű célzással.",
  },
  {
    icon: Megaphone,
    title: "Facebook & Instagram",
    text: "Lead-kampányok munkafotókkal, referenciákkal és ajánlatkérő űrlapokkal.",
  },
  {
    icon: MonitorSmartphone,
    title: "Weboldal készítés",
    text: "Gyors, mobil-first oldal, ami referenciát mutat, bizalmat épít és ajánlatot kér.",
  },
  {
    icon: Filter,
    title: "Funnel & landing page",
    text: "Egy ajánlat, egy oldal, egy gomb. Konverzióra tervezve, nem díszítésre.",
  },
  {
    icon: ClipboardList,
    title: "Űrlapok & lead capture",
    text: "Okos űrlapok, azonnali értesítés, spam-szűrés és forrás-követés.",
  },
  {
    icon: Database,
    title: "CRM rendszer",
    text: "Minden ajánlatkérés egy helyen, pipeline-mal, emlékeztetőkkel és riportokkal.",
  },
  {
    icon: Workflow,
    title: "Automatizálás",
    text: "Automatikus e-mail, SMS és visszahívás-emlékeztető — hogy egy lead se hűljön ki.",
  },
  {
    icon: Mail,
    title: "Email marketing",
    text: "Korábbi ügyfelek, szezonális ajánlatok és referencia-kampányok, amik újra hoznak munkát.",
  },
];

const STEPS = [
  {
    n: "01",
    title: "Audit",
    text: "Átnézzük a hirdetéseket, az oldalt és a leadkezelést. Megmutatjuk, hol szivárog a pénz.",
  },
  {
    n: "02",
    title: "Rendszerépítés",
    text: "Weboldal, funnel, űrlapok, CRM és automatizmusok — együtt, egymásra épülve.",
  },
  {
    n: "03",
    title: "Kampányindítás",
    text: "Google- és Meta-kampányok élesítése mérhető célokkal, tiszta méréssel.",
  },
  {
    n: "04",
    title: "Optimalizálás",
    text: "Heti riport, kreatív-teszt, skálázás. Ami nem hoz leadet, azt leállítjuk.",
  },
];

const SEGMENTS = [
  "GENERÁLKIVITELEZŐK",
  "TETŐFEDŐK",
  "HOMLOKZAT & SZIGETELÉS",
  "NYÍLÁSZÁRÓ",
  "FELÚJÍTÁS",
  "KÖNNYŰSZERKEZET",
  "BURKOLÁS",
  "NAPELEM & GÉPÉSZET",
];

const PROMISES = [
  {
    title: "Valós mérés, nem iparági átlag",
    text: "Kampány-, űrlap- és CRM-szintű követés. A riportban a te kampányaid számait látod, nem egy kitalált benchmarkot.",
  },
  {
    title: "Első három partner",
    text: "Az első három építőipari ügyféllel induló áron és heti egyeztetéssel dolgozunk. Cserébe valós referenciát és esettanulmányt kérünk.",
  },
  {
    title: "Esettanulmányok 3 hónap múlva",
    text: "Az első esettanulmányokat 3–6 hónap múlva tesszük ki, a valós számokkal és az ügyfél írásos hozzájárulásával.",
  },
];

const GUARANTEES = [
  "Nincs 12 hónapos szerződés",
  "Havi riport a te számaiddal",
  "Hirdetési fiók a te neveden",
  "Átlátható, fix ügynökségi díj",
];

function HomePage() {
  return (
    <>
      {/* ---------------- HERO ---------------- */}
      <section className="relative overflow-hidden bg-night pt-32 pb-16 sm:pt-40 sm:pb-24">
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: "var(--gradient-hero)" }}
        />
        <div className="pointer-events-none absolute inset-0 dot-grid opacity-25" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-linear-to-b from-transparent to-background" />

        <div className="relative shell">
          <div className="mx-auto max-w-3xl text-center">
            <Reveal>
              <Eyebrow>Építőipari marketing specialista</Eyebrow>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="mt-7 text-[2.6rem] leading-[1.02] font-semibold text-foreground sm:text-6xl lg:text-7xl">
                Több megkeresés.
                <br />
                <span className="text-gradient-brand">Kevesebb elveszett ajánlat.</span>
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mx-auto mt-7 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                A renovise építőipari cégeknek épít marketingrendszert: Google- és
                Facebook-hirdetés, weboldal, funnel, CRM és automatizált utánkövetés — egy helyen,
                mérhetően.
              </p>
            </Reveal>
            <Reveal delay={240}>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
                <ArrowButton to="/kapcsolat" variant="primary">
                  Visszahívást kérek
                </ArrowButton>
                <ArrowButton to="/folyamat" variant="outline">
                  Hogyan dolgozunk
                </ArrowButton>
              </div>
            </Reveal>
          </div>

          <Reveal delay={320} className="mt-14 sm:mt-20">
            <HeroPanel />
          </Reveal>
        </div>
      </section>

      {/* ---------------- SEGMENTS ---------------- */}
      <section className="border-y border-border bg-background py-8">
        <h2 className="text-center mono-label text-muted-foreground">
          Kikkel dolgozunk · építőipari szakterületek
        </h2>
        <div className="relative mt-6 overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-linear-to-r from-background to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-linear-to-l from-background to-transparent" />
          <div className="flex w-max animate-marquee gap-14 pr-14">
            {[...SEGMENTS, ...SEGMENTS].map((name, i) => (
              <span
                key={`${name}-${i}`}
                className="font-display text-lg font-semibold tracking-tight whitespace-nowrap text-foreground/35"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- SERVICES ---------------- */}
      <section className="bg-background px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <Reveal>
              <Eyebrow>Szolgáltatások</Eyebrow>
              <h2 className="mt-6 text-4xl leading-[1.05] font-semibold text-foreground sm:text-5xl">
                Kilenc eszköz, egy rendszerben
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <p className="max-w-lg text-base leading-relaxed text-muted-foreground lg:pb-2">
                Nem külön szolgáltatásokat adunk el, hanem egy gépezetet: a hirdetés elviszi a
                látogatót az oldalra, az űrlap leadet csinál belőle, a CRM és az automatizálás pedig
                addig dolgozik, amíg szerződés nem lesz.
              </p>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, i) => (
              <Reveal key={service.title} delay={i * 40}>
                <article className="group relative h-full bg-background p-7 transition-colors duration-300 hover:bg-card/60">
                  <div className="flex items-start justify-between">
                    <span className="grid size-11 place-items-center rounded-xl border border-border bg-card/70 text-accent transition-colors duration-300 group-hover:border-primary/40 group-hover:bg-primary/10">
                      <service.icon className="size-5" />
                    </span>
                    <span className="mono-label text-muted-foreground/60">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-6 text-lg font-semibold text-foreground">{service.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {service.text}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10 flex justify-center">
            <ArrowButton to="/szolgaltatasok" variant="outline">
              Részletes szolgáltatások
            </ArrowButton>
          </Reveal>
        </div>
      </section>

      {/* ---------------- PROCESS ---------------- */}
      <section className="relative overflow-hidden border-y border-border bg-night px-5 py-20 sm:px-8 sm:py-28">
        <div className="pointer-events-none absolute inset-0 dot-grid opacity-20" />
        <div className="relative mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <Reveal>
                <Eyebrow>Hogyan dolgozunk</Eyebrow>
                <h2 className="mt-6 text-4xl leading-[1.05] font-semibold text-foreground sm:text-5xl">
                  Négy lépés, nulla találgatás
                </h2>
                <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">
                  Az első hetekben rendet teszünk a mérésben és a leadkezelésben. Utána lehet
                  skálázni — addig nincs értelme többet költeni.
                </p>
                <div className="mt-8">
                  <ArrowButton to="/kapcsolat" variant="primary">
                    Kérj visszahívást
                  </ArrowButton>
                </div>
              </Reveal>
            </div>

            <div className="flex flex-col gap-4">
              {STEPS.map((step, i) => (
                <Reveal key={step.n} delay={i * 70}>
                  <div className="group relative overflow-hidden rounded-2xl border border-border bg-card/50 p-6 transition-colors duration-300 hover:border-primary/40 hover:bg-card/80 sm:p-8">
                    <div className="flex items-start gap-5">
                      <span className="font-display text-2xl font-semibold text-primary/70 transition-colors group-hover:text-accent">
                        {step.n}
                      </span>
                      <div>
                        <h3 className="text-xl font-semibold text-foreground">{step.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                          {step.text}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- HONESTY / FIRST CLIENTS ---------------- */}
      <section className="bg-paper px-5 py-20 text-paper-foreground sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
            <Reveal>
              <Eyebrow tone="ink">Őszintén</Eyebrow>
              <h2 className="mt-6 max-w-xl text-4xl leading-[1.05] font-semibold sm:text-5xl">
                Még nincsenek esettanulmányaink. Nem is találunk ki őket.
              </h2>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-ink-muted">
                A renovise fiatal ügynökség, egyetlen fókusszal: építőipar. Ahelyett, hogy más cégek
                eredményeit tennénk a saját oldalunkra, megmutatjuk, pontosan mit kapsz az első 90
                napban — és hogyan mérjük.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ArrowButton to="/kapcsolat" variant="ink">
                  Induló partnernek jelentkezem
                </ArrowButton>
                <ArrowButton to="/folyamat" variant="secondary">
                  90 napos terv
                </ArrowButton>
              </div>
            </Reveal>

            <div className="flex flex-col gap-4">
              {PROMISES.map((item, i) => (
                <Reveal key={item.title} delay={i * 80}>
                  <div className="rounded-2xl border border-hairline bg-paper p-6 sm:p-7">
                    <div className="flex items-start gap-4">
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-hairline bg-paper-foreground/5 text-brand-deep">
                        <ShieldCheck className="size-5" />
                      </span>
                      <div>
                        <h3 className="text-lg font-semibold">{item.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.text}</p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- TRUST ---------------- */}
      <section className="relative overflow-hidden bg-night px-5 py-20 sm:px-8 sm:py-28">
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: "var(--gradient-hero)" }}
        />
        <div className="relative mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <Reveal>
              <Eyebrow>Miért a renovise</Eyebrow>
              <h2 className="mt-6 text-4xl leading-[1.05] font-semibold text-foreground sm:text-5xl">
                Építőipari fókusz, nem „mindenkihez” szóló ügynökség
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                Csak építőipari cégekkel dolgozunk. Ismerjük a szezonalitást, az ajánlatadás
                logikáját és azt, miért döntenek az ügyfelek 3 hét gondolkodás után.
              </p>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {[
              {
                title: "Minden forint mérhető",
                text: "Kampány-, űrlap- és CRM-szintű követés. Látod, melyik hirdetésből lett szerződés.",
              },
              {
                title: "Egy rendszer, egy felelős",
                text: "Hirdetés, oldal, funnel, CRM és automatizálás egy csapattól — nincs egymásra mutogatás.",
              },
              {
                title: "Építőipari kreatív",
                text: "Munkafotók, referenciák, előtte-utána tartalmak. A bizalom itt nem szöveggel épül.",
              },
            ].map((card, i) => (
              <Reveal key={card.title} delay={i * 80}>
                <div className="h-full rounded-2xl border border-border bg-card/60 p-7 backdrop-blur">
                  <span className="mono-label text-accent">0{i + 1}</span>
                  <h3 className="mt-4 text-lg font-semibold text-foreground">{card.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {card.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10">
            <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 border-t border-border pt-8">
              {GUARANTEES.map((item) => (
                <li
                  key={item}
                  className="inline-flex items-center gap-2 text-sm text-muted-foreground"
                >
                  <ArrowUpRight className="size-3.5 text-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ---------------- FAQ ---------------- */}
      <section className="bg-paper px-5 py-20 text-paper-foreground sm:px-8 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <Eyebrow tone="ink">GYIK</Eyebrow>
            <h2 className="mt-6 text-4xl leading-[1.05] font-semibold sm:text-5xl">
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
            <FaqAccordion items={FAQ} />
          </Reveal>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
