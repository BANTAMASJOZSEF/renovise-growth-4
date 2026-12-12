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
  Target,
  Workflow,
} from "lucide-react";

import { ArrowButton } from "@/components/site/arrow-button";
import { CtaSection } from "@/components/site/cta-section";
import { Eyebrow } from "@/components/site/eyebrow";
import { FaqAccordion, type FaqItem } from "@/components/site/faq-accordion";
import { HeroPanel } from "@/components/site/hero-panel";
import { Reveal } from "@/components/site/reveal";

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
      { name: "twitter:card", content: "summary_large_image" },
    ],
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
          telephone: "+36 30 123 4567",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Váci utca 12.",
            postalCode: "1052",
            addressLocality: "Budapest",
            addressCountry: "HU",
          },
          knowsAbout: [
            "Építőipari marketing",
            "Google Ads",
            "Facebook Ads",
            "CRM",
            "Marketing automatizálás",
          ],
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

const CASES = [
  {
    client: "Kovács Építő Kft.",
    tag: "Generálkivitelezés · Budapest",
    title: "3,1× több ajánlatkérés 90 nap alatt",
    image:
      "https://vibe.filesafe.space/1797115214266089135/assets/9275de11-431b-4f11-a7bf-78b16ec1a408.png",
    stats: [
      ["3,1×", "több ajánlatkérés"],
      ["1 850 Ft", "költség / lead"],
      ["42%", "ajánlat → szerződés"],
    ],
  },
  {
    client: "Tetőlux",
    tag: "Tetőfedés · országos",
    title: "Országos lefedettség helyi költségen",
    image:
      "https://vibe.filesafe.space/1797115214266089135/assets/18b66796-6d5b-441f-aada-31be29c6710c.png",
    stats: [
      ["−38%", "költség / lead"],
      ["4,2%", "kattintási arány"],
      ["12 hét", "első megtérülés"],
    ],
  },
  {
    client: "Stonework",
    tag: "Homlokzat & felújítás",
    title: "Az utánkövetés lett a legjobb értékesítő",
    image:
      "https://vibe.filesafe.space/1797115214266089135/assets/218ee772-6d2d-4b39-953a-0aa70eae8eb5.png",
    stats: [
      ["+27%", "zárási arány"],
      ["0", "elveszett lead"],
      ["5 nap", "átlagos válaszidő → 4 óra"],
    ],
  },
];

const TESTIMONIALS = [
  {
    quote:
      "Korábban a Facebook-hirdetés csak lájkokat hozott. Most hetente jön 8–10 komoly ajánlatkérés, és mindegyik bent van a CRM-ben.",
    name: "Kovács Zsolt",
    role: "ügyvezető, Kovács Építő Kft.",
  },
  {
    quote:
      "A weboldal és a funnel újraépítése után ugyanannyi hirdetésből kétszer annyi megkeresés jött. A riportot értem, nem csak nézem.",
    name: "Balogh Anita",
    role: "marketing, Tetőlux",
  },
  {
    quote:
      "Az automatizált utánkövetés fogta meg a legtöbb munkát. Amire eddig hetek múlva emlékeztünk, az most 4 órán belül választ kap.",
    name: "Szabó Márton",
    role: "tulajdonos, Stonework",
  },
];

const FAQ: FaqItem[] = [
  {
    q: "Mennyi idő alatt látszik eredmény?",
    a: "Az első ajánlatkérések általában 2–3 héten belül megjelennek, a stabil, kiszámítható leadmennyiség 8–12 hét. A weboldal- és funnel-építés ezt előzi meg, mert a hirdetés csak olyan jó, amilyen oldalra küldjük.",
  },
  {
    q: "Mekkora a minimális havi büdzsé?",
    a: "Építőiparban a hirdetési költés jellemzően 300 000 Ft-tól indul, az ügynökségi díj ettől független, fix összeg. Az audit után pontos számot adunk arra, mennyi leadre számíthatsz adott büdzsénél.",
  },
  {
    q: "Kisvállalkozással is dolgoztok?",
    a: "Igen. Ügyfeleink többsége 5–50 fős kivitelező, tetőfedő, nyílászáró- vagy felújító cég. A rendszert a cég méretéhez szabjuk, nem fordítva.",
  },
  {
    q: "Nekünk már van weboldalunk. Át kell építeni?",
    a: "Nem feltétlenül. Ha a jelenlegi oldal gyors, mobilbarát és van rajta tiszta ajánlatkérő útvonal, akkor a hirdetést és a funnelt arra építjük. Ha nem, megmutatjuk, mi az a 3 dolog, ami a legtöbb leadet viszi el.",
  },
  {
    q: "Milyen CRM-et használtok?",
    a: "Saját, építőiparra szabott CRM-rendszert állítunk be: ajánlatkérés → ajánlat → egyeztetés → szerződés pipeline, emlékeztetőkkel és automatizált utánkövetéssel. Meglévő rendszeredhez is tudunk kapcsolódni.",
  },
  {
    q: "Van hosszú távú szerződés?",
    a: "Nincs 12 hónapos elköteleződés. 3 hónapos induló időszakkal dolgozunk, utána havi díjas együttműködés — ha az eredmények nem győznek meg, bármikor kiléphetsz.",
  },
];

const CLIENTS = [
  "KOVÁCS ÉPÍTŐ",
  "TETŐLUX",
  "STONEWORK",
  "ALFA KIVITELEZŐ",
  "GRANIT & BETON",
  "HOMLOK MESTER",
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

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <Reveal>
              <Eyebrow>Építőipari marketing · 2019 óta</Eyebrow>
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
                  Ingyenes auditot kérek
                </ArrowButton>
                <ArrowButton to="/szolgaltatasok" variant="outline">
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

      {/* ---------------- CLIENT STRIP ---------------- */}
      <section className="border-y border-border bg-background py-8">
        <p className="text-center mono-label text-muted-foreground">
          Építőipari cégek, akikkel dolgozunk
        </p>
        <div className="relative mt-6 overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-linear-to-r from-background to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-linear-to-l from-background to-transparent" />
          <div className="flex w-max animate-marquee gap-14 pr-14">
            {[...CLIENTS, ...CLIENTS].map((name, i) => (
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
                    Kezdjük az audittal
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

      {/* ---------------- CASES ---------------- */}
      <section className="bg-paper px-5 py-20 text-paper-foreground sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Reveal>
              <Eyebrow tone="ink">Eredmények</Eyebrow>
              <h2 className="mt-6 max-w-xl text-4xl leading-[1.05] font-semibold sm:text-5xl">
                Számok, amiket a kivitelező is ért
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <ArrowButton to="/esettanulmanyok" variant="ink">
                Összes esettanulmány
              </ArrowButton>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {CASES.map((item, i) => (
              <Reveal key={item.client} delay={i * 80}>
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-hairline bg-card">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={item.image}
                      alt={`${item.client} — ${item.tag}`}
                      loading="lazy"
                      className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-night/80 via-night/10 to-transparent" />
                    <span className="absolute bottom-4 left-4 mono-label text-foreground/90">
                      {item.tag}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="font-display text-sm font-semibold tracking-wide text-accent">
                      {item.client}
                    </p>
                    <h3 className="mt-2 text-xl leading-snug font-semibold text-foreground">
                      {item.title}
                    </h3>
                    <dl className="mt-6 grid grid-cols-3 gap-3 border-t border-border pt-5">
                      {item.stats.map(([value, label]) => (
                        <div key={label}>
                          <dt className="font-display text-lg font-semibold text-foreground">
                            {value}
                          </dt>
                          <dd className="mt-1 text-[11px] leading-snug text-muted-foreground">
                            {label}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- TESTIMONIALS ---------------- */}
      <section className="bg-paper px-5 pb-20 text-paper-foreground sm:px-8 sm:pb-28">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="grid gap-6 border-t border-hairline pt-14 lg:grid-cols-3">
              {TESTIMONIALS.map((t) => (
                <figure
                  key={t.name}
                  className="flex h-full flex-col justify-between rounded-2xl border border-hairline bg-paper p-7"
                >
                  <blockquote className="text-base leading-relaxed text-paper-foreground">
                    „{t.quote}”
                  </blockquote>
                  <figcaption className="mt-7 flex items-center gap-3 border-t border-hairline pt-5">
                    <span className="grid size-10 place-items-center rounded-full bg-linear-to-br from-brand-deep to-brand-glow text-xs font-bold text-primary-foreground">
                      {t.name
                        .split(" ")
                        .map((p) => p[0])
                        .join("")}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-paper-foreground">{t.name}</p>
                      <p className="text-xs text-ink-muted">{t.role}</p>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </Reveal>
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
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 border-t border-border pt-8">
              {[
                "Google Ads Partner",
                "Meta Business Partner",
                "Átlagos CPL −31%",
                "98% ügyfélmegtartás",
              ].map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-2 text-sm text-muted-foreground"
                >
                  <ArrowUpRight className="size-3.5 text-accent" />
                  {item}
                </span>
              ))}
            </div>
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
