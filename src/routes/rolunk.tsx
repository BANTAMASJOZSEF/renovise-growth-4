import { createFileRoute } from "@tanstack/react-router";
import {
  Compass,
  Handshake,
  MonitorSmartphone,
  Ruler,
  ShieldCheck,
  Target,
  Workflow,
} from "lucide-react";

import { ArrowButton } from "@/components/site/arrow-button";
import { CtaSection } from "@/components/site/cta-section";
import { Eyebrow } from "@/components/site/eyebrow";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";

const OG_IMAGE =
  "https://vibe.filesafe.space/1797115214266089135/assets/f13b0636-30b3-466b-a1a0-eceb5969b11d.png";

export const Route = createFileRoute("/rolunk")({
  head: () => ({
    meta: [
      { title: "Rólunk — renovise építőipari marketing ügynökség" },
      {
        name: "description",
        content:
          "A renovise csak építőipari cégekkel dolgozik. Ismerjük a szezonalitást, az ajánlatadás logikáját és azt, hogyan döntenek a megrendelők.",
      },
      { property: "og:title", content: "Rólunk — renovise" },
      {
        property: "og:description",
        content:
          "Építőipari fókuszú marketing ügynökség: hirdetés, weboldal, funnel, CRM, automatizálás.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://renovise.hu/rolunk" },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:alt", content: "renovise — építőipari marketing ügynökség" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: OG_IMAGE },
      { name: "twitter:image:alt", content: "renovise — építőipari marketing ügynökség" },
    ],
    links: [{ rel: "canonical", href: "https://renovise.hu/rolunk" }],
  }),
  component: AboutPage,
});

const VALUES = [
  {
    icon: Ruler,
    title: "Mérhető, nem hangulat",
    text: "Minden döntést adat előz meg. Ha egy csatorna nem hoz ajánlatkérést, azt leállítjuk — akkor is, ha szép a kreatív.",
  },
  {
    icon: Handshake,
    title: "Egy csapat, egy felelős",
    text: "Nincs alvállalkozó lánc. A stratéga, a médiabuyer és a fejlesztő ugyanabban a csatornában van veled.",
  },
  {
    icon: Compass,
    title: "Építőipari tudás",
    text: "Tudjuk, mi a különbség a generálkivitelezés és a homlokzat-felújítás között — és hogy ez hogyan változtatja meg a hirdetést.",
  },
  {
    icon: ShieldCheck,
    title: "Nincs elköteleződés",
    text: "3 hónapos induló időszak, utána havi díj. Ha nem hozzuk a számokat, nem tartunk vissza szerződéssel.",
  },
];

const ROLES = [
  {
    icon: Compass,
    title: "Stratégia & ügyfélkapcsolat",
    text: "Ő tartja a fókuszt: melyik szolgáltatásra, melyik településen érdemes menni, és mit jelent a siker a te cégednél.",
  },
  {
    icon: Target,
    title: "Performance marketing",
    text: "Google- és Meta-kampányok, kulcsszavak, közönségek, büdzsé-allokáció és heti optimalizálás.",
  },
  {
    icon: MonitorSmartphone,
    title: "Web & funnel",
    text: "Oldal, landoló oldalak, űrlapok és mérés. Minden, ami a látogatóból ajánlatkérést csinál.",
  },
  {
    icon: Workflow,
    title: "CRM & automatizálás",
    text: "Pipeline, értesítések, utánkövetési sorozatok — hogy egy megkeresés se hűljön ki.",
  },
];

const FACTS = [
  ["30 perc", "ingyenes hívás, képernyőmegosztással"],
  ["1 munkanap", "válaszidő minden megkeresésre"],
  ["90 nap", "az első mérhető ciklus"],
  ["3 hónap", "induló időszak, utána havi díj"],
];

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Rólunk"
        title={
          <>
            Építőipari marketing,
            <br />
            <span className="text-gradient-brand">mérnöki precizitással</span>
          </>
        }
        lead="A renovise fiatal ügynökség, egyetlen fókusszal: kivitelező, tetőfedő, nyílászáró- és felújító cégek marketingje. Nem minden iparágat szolgálunk ki — ez a specializáció a legnagyobb előnyöd."
      >
        <div className="flex flex-wrap gap-3">
          <ArrowButton to="/kapcsolat" variant="primary">
            Ismerkedjünk meg
          </ArrowButton>
          <ArrowButton to="/folyamat" variant="outline">
            Hogyan dolgozunk
          </ArrowButton>
        </div>
      </PageHero>

      {/* story */}
      <section className="bg-background px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <Reveal>
            <Eyebrow>Történetünk</Eyebrow>
            <h2 className="mt-6 text-3xl leading-[1.08] font-semibold text-foreground sm:text-4xl">
              Azért kezdtünk építőiparral, mert ott a legdrágább az elveszett lead
            </h2>
            <div className="mt-6 flex flex-col gap-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              <p>
                Az építőiparban egy ajánlatkérés sokkal többet ér, mint egy webáruház látogatója:
                egy tetőcsere vagy egy generálkivitelezés milliós tétel. Mégis itt látni a legtöbb
                helyen, hogy a megkeresések hetekig válasz nélkül állnak, mert nincs rendszer, ami
                emlékeztetne rájuk.
              </p>
              <p>
                Ez a felismerés lett a renovise alapja. Nem hirdetéskezelő cég vagyunk, hanem
                rendszerépítő: a hirdetéstől a szerződésig minden lépést összekötünk, és mindent
                mérünk, ami mérhető.
              </p>
              <p>
                Új ügynökségként indulunk, ezért az első partnereinkkel különösen szoroson
                dolgozunk: heti egyeztetés, induló ár, és a valós számokból születő első
                esettanulmányok — az ő hozzájárulásukkal.
              </p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="relative overflow-hidden rounded-3xl border border-border">
              <img
                src="https://vibe.filesafe.space/1797115214266089135/assets/740342b0-6948-4827-b04b-3c4631ecd2a6.png"
                alt="Építőipari tervek, bukósisak és kampányriport egy asztalon — a renovise munkamódszere"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-night/60 via-transparent to-transparent" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* facts */}
      <section className="border-y border-border bg-night px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {FACTS.map(([value, label], i) => (
            <Reveal key={label} delay={i * 70}>
              <div className="border-l border-border pl-5">
                <p className="font-display text-3xl font-semibold text-foreground">{value}</p>
                <p className="mt-2 text-sm leading-snug text-muted-foreground">{label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* values */}
      <section className="bg-paper px-5 py-20 text-paper-foreground sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <Eyebrow tone="ink">Ahogy dolgozunk</Eyebrow>
            <h2 className="mt-6 max-w-xl text-4xl leading-[1.05] font-semibold sm:text-5xl">
              Négy szabály, amit nem szegünk meg
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-hairline bg-hairline sm:grid-cols-2">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 60}>
                <div className="h-full bg-paper p-7 sm:p-9">
                  <span className="grid size-11 place-items-center rounded-xl border border-hairline bg-paper-foreground/5 text-brand-deep">
                    <v.icon className="size-5" />
                  </span>
                  <h3 className="mt-6 text-lg font-semibold">{v.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* roles */}
      <section className="bg-paper px-5 pb-20 text-paper-foreground sm:px-8 sm:pb-28">
        <div className="mx-auto max-w-7xl border-t border-hairline pt-16">
          <Reveal>
            <Eyebrow tone="ink">Kivel dolgozol</Eyebrow>
            <h2 className="mt-6 max-w-xl text-4xl leading-[1.05] font-semibold sm:text-5xl">
              Kis csapat, közvetlen elérés
            </h2>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-ink-muted">
              Nincs account manager lánc. Azokkal beszélsz, akik a munkát is végzik — négy
              területen, egy csatornán.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ROLES.map((role, i) => (
              <Reveal key={role.title} delay={i * 70}>
                <div className="flex h-full flex-col rounded-2xl border border-hairline bg-paper p-6">
                  <span className="grid size-11 place-items-center rounded-xl border border-hairline bg-paper-foreground/5 text-brand-deep">
                    <role.icon className="size-5" />
                  </span>
                  <p className="mt-5 text-base font-semibold">{role.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{role.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        title="Nézzük meg együtt, hol tart most a marketingetek"
        text="30 perc, konkrét lista arról, mit érdemes először rendbe tenni. Nincs kötelezettség, nincs sales nyomás."
      />
    </>
  );
}
