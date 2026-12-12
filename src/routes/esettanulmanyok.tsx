import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { ArrowButton } from "@/components/site/arrow-button";
import { CtaSection } from "@/components/site/cta-section";
import { Eyebrow } from "@/components/site/eyebrow";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";

export const Route = createFileRoute("/esettanulmanyok")({
  head: () => ({
    meta: [
      { title: "Esettanulmányok — renovise építőipari marketing" },
      {
        name: "description",
        content:
          "Építőipari marketing esettanulmányok: több ajánlatkérés, alacsonyabb költség/lead, jobb zárási arány generálkivitelező, tetőfedő és homlokzat-felújító cégeknél.",
      },
      { property: "og:title", content: "Esettanulmányok — renovise" },
      {
        property: "og:description",
        content: "Valós számok építőipari cégektől: ajánlatkérés, költség/lead, zárási arány.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CasesPage,
});

const CASES = [
  {
    client: "Kovács Építő Kft.",
    tag: "Generálkivitelezés · Budapest és agglomeráció",
    title: "3,1× több ajánlatkérés 90 nap alatt",
    image:
      "https://vibe.filesafe.space/1797115214266089135/assets/9275de11-431b-4f11-a7bf-78b16ec1a408.png",
    problem:
      "A cég évekig csak ajánlásból dolgozott. Volt weboldal, de azon nem volt ajánlatkérő űrlap, a Google Ads fiók pedig egy régi kampányra épült, 9 800 Ft-os költség/lead mellett.",
    solution:
      "Új weboldal referenciastruktúrával, három szolgáltatás-specifikus landoló oldal, tiszta Google Ads szerkezet és CRM-be kötött űrlap. Az ajánlatkérésekre 4 órán belüli válasz-szabály indult.",
    stats: [
      ["3,1×", "több ajánlatkérés"],
      ["1 850 Ft", "költség / lead"],
      ["42%", "ajánlat → szerződés"],
      ["90 nap", "első mérhető eredmény"],
    ],
  },
  {
    client: "Tetőlux",
    tag: "Tetőfedés · országos lefedettség",
    title: "Országos lefedettség helyi költségen",
    image:
      "https://vibe.filesafe.space/1797115214266089135/assets/18b66796-6d5b-441f-aada-31be29c6710c.png",
    problem:
      "Országos szolgáltatás, de a kampányok Budapestre voltak beállítva. A csapat 200 km-re is kiautózott olyan munkákért, amik nem térültek meg.",
    solution:
      "Település-szintű kampánystruktúra, megyénkénti büdzsé-plafon és külön landoló oldal minden szolgáltatásra. A Meta-kampányok munkafotókra és előtte-utána videókra épültek.",
    stats: [
      ["−38%", "költség / lead"],
      ["4,2%", "kattintási arány"],
      ["12 hét", "első megtérülés"],
      ["7 megye", "célzott lefedettség"],
    ],
  },
  {
    client: "Stonework",
    tag: "Homlokzat-felújítás · Budapest",
    title: "Az utánkövetés lett a legjobb értékesítő",
    image:
      "https://vibe.filesafe.space/1797115214266089135/assets/218ee772-6d2d-4b39-953a-0aa70eae8eb5.png",
    problem:
      "Sok lead, kevés szerződés. Az ajánlatok kimentek e-mailben, aztán csend. Átlagosan 5 nap telt el az első válaszig.",
    solution:
      "CRM pipeline bevezetése, automatikus 3 lépéses utánkövetés (e-mail → SMS → telefonos feladat), és egy 6 hónapos újraaktiváló sorozat a meg nem nyert ajánlatokra.",
    stats: [
      ["+27%", "zárási arány"],
      ["0", "elveszett lead"],
      ["4 óra", "átlagos válaszidő"],
      ["19%", "visszatérő ajánlat"],
    ],
  },
];

function CasesPage() {
  return (
    <>
      <PageHero
        eyebrow="Esettanulmányok"
        title={
          <>
            Valós számok,
            <br />
            <span className="text-gradient-brand">építőipari cégektől</span>
          </>
        }
        lead="Nem látogatottságot és lájkokat mutatunk, hanem ajánlatkérést, költséget és szerződést. Három eset, három különböző kiindulópont."
      >
        <div className="flex flex-wrap gap-3">
          <ArrowButton to="/kapcsolat" variant="primary">
            Saját auditot kérek
          </ArrowButton>
          <ArrowButton to="/szolgaltatasok" variant="outline">
            Szolgáltatások
          </ArrowButton>
        </div>
      </PageHero>

      <section className="bg-background px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto flex max-w-7xl flex-col gap-16 sm:gap-24">
          {CASES.map((item, i) => (
            <Reveal key={item.client}>
              <article className="grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-14">
                <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="relative overflow-hidden rounded-3xl border border-border">
                    <img
                      src={item.image}
                      alt={`${item.client} — ${item.tag}`}
                      loading="lazy"
                      className="aspect-[16/11] w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-night/70 via-transparent to-transparent" />
                    <span className="absolute bottom-4 left-4 mono-label text-foreground/90">
                      {item.tag}
                    </span>
                  </div>
                </div>

                <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                  <p className="mono-label text-accent">{item.client}</p>
                  <h2 className="mt-4 text-3xl leading-[1.08] font-semibold text-foreground sm:text-4xl">
                    {item.title}
                  </h2>

                  <div className="mt-7 flex flex-col gap-5">
                    <div>
                      <p className="mono-label text-muted-foreground">Kiindulópont</p>
                      <p className="mt-2 text-sm leading-relaxed text-foreground/80">
                        {item.problem}
                      </p>
                    </div>
                    <div>
                      <p className="mono-label text-muted-foreground">Amit építettünk</p>
                      <p className="mt-2 text-sm leading-relaxed text-foreground/80">
                        {item.solution}
                      </p>
                    </div>
                  </div>

                  <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-4">
                    {item.stats.map(([value, label]) => (
                      <div key={label} className="bg-card/70 p-4">
                        <dt className="font-display text-xl font-semibold text-foreground">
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
      </section>

      <section className="border-y border-border bg-night px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["+31%", "átlagos költség/lead javulás"],
            ["18 nap", "első ajánlatkérés átlagosan"],
            ["4 óra", "átlagos válaszidő ügyfeleinknél"],
            ["98%", "ügyfélmegtartás 12 hónapon túl"],
          ].map(([value, label], i) => (
            <Reveal key={label} delay={i * 70}>
              <div className="border-l border-border pl-5">
                <p className="font-display text-3xl font-semibold text-foreground">{value}</p>
                <p className="mt-2 text-sm leading-snug text-muted-foreground">{label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-paper px-5 py-20 text-paper-foreground sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <Eyebrow tone="ink">Ügyfeleink mondták</Eyebrow>
          </Reveal>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {[
              {
                q: "A legjobb dolog, hogy végre látom, melyik hirdetésből lett munka. Eddig vakon költöttünk.",
                n: "Kovács Zsolt",
                r: "Kovács Építő Kft.",
              },
              {
                q: "A település-szintű beállítás óta nem utazunk feleslegesen. Ez a legnagyobb különbség.",
                n: "Balogh Anita",
                r: "Tetőlux",
              },
              {
                q: "Az automatikus utánkövetés több munkát hozott, mint bármelyik hirdetés.",
                n: "Szabó Márton",
                r: "Stonework",
              },
            ].map((t, i) => (
              <Reveal key={t.n} delay={i * 80}>
                <figure className="flex h-full flex-col justify-between rounded-2xl border border-hairline bg-paper p-7">
                  <blockquote className="text-base leading-relaxed">„{t.q}”</blockquote>
                  <figcaption className="mt-6 flex items-center gap-3 border-t border-hairline pt-5">
                    <span className="grid size-9 place-items-center rounded-full bg-linear-to-br from-brand-deep to-brand-glow text-[11px] font-bold text-primary-foreground">
                      {t.n
                        .split(" ")
                        .map((p) => p[0])
                        .join("")}
                    </span>
                    <div>
                      <p className="text-sm font-semibold">{t.n}</p>
                      <p className="text-xs text-ink-muted">{t.r}</p>
                    </div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12">
            <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-hairline bg-paper-foreground/5 p-6">
              <ArrowUpRight className="size-5 text-brand-deep" />
              <p className="flex-1 text-sm text-ink-muted">
                Az esettanulmányokban szereplő cégnevek és adatok ügyfeleink hozzájárulásával
                szerepelnek. A számok 3–12 hónapos időszakokat ölelnek fel.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaSection
        title="A következő esettanulmány a te céged lehet"
        text="Kezdjük egy 30 perces ingyenes audittal. Megmutatjuk, hol veszíted el most az ajánlatkéréseket."
      />
    </>
  );
}
