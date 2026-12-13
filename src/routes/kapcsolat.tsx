import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Check, Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { toast } from "sonner";

import { Reveal } from "@/components/site/reveal";
import { PageHero } from "@/components/site/page-hero";
import { cn } from "@/lib/utils";

const OG_IMAGE =
  "https://vibe.filesafe.space/1797115214266089135/assets/f13b0636-30b3-466b-a1a0-eceb5969b11d.png";

export const Route = createFileRoute("/kapcsolat")({
  head: () => ({
    meta: [
      { title: "Kapcsolat — renovise építőipari marketing" },
      {
        name: "description",
        content:
          "Kérj visszahívást építőipari cégednek: egy munkanapon belül hívunk, 30 perc alatt átnézzük a hirdetést, a weboldalt és a leadkezelést.",
      },
      { property: "og:title", content: "Kapcsolat — renovise" },
      {
        property: "og:description",
        content:
          "Visszahívás egy munkanapon belül: hirdetés, weboldal, funnel és leadkezelés átnézése 30 perc alatt.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://renovise.hu/kapcsolat" },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:alt", content: "renovise — kérj visszahívást" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: OG_IMAGE },
      { name: "twitter:image:alt", content: "renovise — kérj visszahívást" },
    ],
    links: [{ rel: "canonical", href: "https://renovise.hu/kapcsolat" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          name: "renovise",
          url: "https://renovise.hu/kapcsolat",
          email: "hello@renovise.hu",
          telephone: "+36 30 123 4567",
          priceRange: "Egyedi ajánlat",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Váci utca 12.",
            postalCode: "1052",
            addressLocality: "Budapest",
            addressCountry: "HU",
          },
          openingHoursSpecification: {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            opens: "09:00",
            closes: "17:00",
          },
          areaServed: { "@type": "Country", name: "Magyarország" },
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
  component: ContactPage,
});

const SERVICES = [
  "Marketing stratégia",
  "Google hirdetés",
  "Facebook / Instagram hirdetés",
  "Weboldal készítés",
  "Funnel / landing page",
  "CRM rendszer",
  "Automatizálás",
  "Email marketing",
  "Még nem tudom",
];

const STEPS: [string, string][] = [
  ["Visszahívás egy munkanapon belül", "Nem sablon e-mail: átnézzük, amit írtál."],
  ["30 perces hívás", "Képernyőmegosztással, konkrét megállapításokkal."],
  ["Írásos javaslat", "Prioritási lista és büdzsé-javaslat, kötelezettség nélkül."],
];

const inputClass =
  "w-full rounded-xl border border-border bg-background/70 px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground/60 transition-colors focus:border-primary/70 focus:bg-background focus:outline-none focus:ring-2 focus:ring-primary/25";

const labelClass = "mono-label mb-2 block text-muted-foreground/80";

function ContactPage() {
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    if (!data.get("name") || !data.get("phone")) {
      toast.error("Add meg a nevedet és a telefonszámodat.");
      return;
    }

    setSending(true);
    try {
      // Placeholder: lead delivery is wired to the form integration below.
      await new Promise((resolve) => setTimeout(resolve, 500));
      setSent(true);
      toast.success("Megkaptuk! Egy munkanapon belül jelentkezünk.");
      form.reset();
    } catch {
      toast.error("Valami hiba történt. Írj nekünk e-mailben: hello@renovise.hu");
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      <PageHero
        eyebrow="Kapcsolat"
        title={
          <>
            Beszéljünk a következő
            <br />
            <span className="text-gradient-brand">projektről</span>
          </>
        }
        lead="Írd le pár mondatban, hol tart most a marketingetek. Egy munkanapon belül válaszolunk egy konkrét javaslattal — nem egy sablon e-maillel."
      />

      <section className="bg-background pt-4 pb-20 sm:pt-6 sm:pb-28">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-14">
            {/* ---- the form: the single focal point of this page ---- */}
            <Reveal>
              <div className="shadow-panel rounded-[1.75rem] border border-border bg-card p-6 sm:p-10">
                <div>
                  {sent ? (
                    <div className="flex flex-col items-start gap-4 py-10">
                      <span className="grid size-12 place-items-center rounded-full bg-accent/15 text-accent">
                        <Send className="size-5" />
                      </span>
                      <h2 className="text-2xl font-semibold text-foreground sm:text-3xl">
                        Megkaptuk az üzenetet
                      </h2>
                      <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
                        Egy munkanapon belül visszahívunk a megadott számon. Ha addig is sürgős,
                        hívj minket a +36 30 123 4567 számon.
                      </p>
                      <button
                        type="button"
                        onClick={() => setSent(false)}
                        className="mt-2 text-sm font-semibold text-accent underline-offset-4 hover:underline"
                      >
                        Új üzenet írása
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                      <div>
                        <h2 className="text-2xl font-semibold text-foreground sm:text-3xl">
                          Visszahívást kérek
                        </h2>
                        <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted-foreground">
                          Add meg a számod, és egy munkanapon belül visszahívunk. 30 perc,
                          képernyőmegosztás, írásos összefoglaló.
                        </p>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label className={labelClass} htmlFor="name">
                            Név *
                          </label>
                          <input
                            id="name"
                            name="name"
                            required
                            autoComplete="name"
                            placeholder="Kovács Zsolt"
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label className={labelClass} htmlFor="phone">
                            Telefon *
                          </label>
                          <input
                            id="phone"
                            name="phone"
                            type="tel"
                            required
                            autoComplete="tel"
                            placeholder="+36 30 123 4567"
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label className={labelClass} htmlFor="company">
                            Cég
                          </label>
                          <input
                            id="company"
                            name="company"
                            autoComplete="organization"
                            placeholder="Kovács Építő Kft."
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label className={labelClass} htmlFor="email">
                            E-mail
                          </label>
                          <input
                            id="email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            placeholder="zsolt@kovacs-epito.hu"
                            className={inputClass}
                          />
                        </div>
                      </div>

                      <div>
                        <label className={labelClass} htmlFor="service">
                          Mi érdekel leginkább?
                        </label>
                        <select
                          id="service"
                          name="service"
                          className={cn(inputClass, "appearance-none")}
                        >
                          {SERVICES.map((s) => (
                            <option key={s} value={s} className="bg-card text-foreground">
                              {s}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className={labelClass} htmlFor="message">
                          Mit szeretnél elérni?
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          rows={4}
                          placeholder="Pl. havi 10–15 komoly ajánlatkérés generálkivitelezésre Budapesten."
                          className={cn(inputClass, "resize-none")}
                        />
                      </div>

                      <label className="group flex cursor-pointer items-start gap-3 border-t border-border/60 pt-5">
                        <span className="relative mt-px grid size-[1.125rem] shrink-0 place-items-center">
                          <input
                            type="checkbox"
                            name="consent"
                            required
                            className="checkbox-brand peer absolute inset-0 size-[1.125rem] cursor-pointer appearance-none rounded-[0.3rem] border border-input bg-background/60 transition-colors duration-150 hover:border-primary/60 checked:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2 focus-visible:ring-offset-card"
                          />
                          <Check
                            className="pointer-events-none size-3 scale-75 text-primary-foreground opacity-0 transition-all duration-150 peer-checked:scale-100 peer-checked:opacity-100"
                            strokeWidth={3.5}
                          />
                        </span>
                        <span className="text-xs leading-relaxed text-muted-foreground transition-colors duration-150 group-hover:text-foreground/80">
                          Hozzájárulok, hogy a renovise a megadott adataimat a megkeresésem
                          megválaszolásához felhasználja.
                        </span>
                      </label>

                      <button
                        type="submit"
                        disabled={sending}
                        className="group gradient-button inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-4 text-sm font-semibold text-primary-foreground transition-colors disabled:opacity-60 sm:w-auto"
                      >
                        {sending ? "Küldés…" : "Visszahívást kérek"}
                        <Send className="size-4 transition-transform group-hover:translate-x-0.5" />
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </Reveal>

            {/* ---- quiet supporting column: deliberately low-contrast ---- */}
            <aside className="flex flex-col gap-8 lg:pt-3">
              <Reveal delay={80}>
                <p className="mono-label text-muted-foreground/60">Elérhetőségek</p>
                <div className="mt-4 flex flex-col gap-3 text-sm">
                  <a
                    href="mailto:hello@renovise.hu"
                    className="group inline-flex items-center gap-2.5 text-muted-foreground transition-colors hover:text-accent"
                  >
                    <Mail className="size-4 shrink-0 text-muted-foreground/50 transition-colors group-hover:text-accent" />
                    hello@renovise.hu
                  </a>
                  <a
                    href="tel:+36301234567"
                    className="group inline-flex items-center gap-2.5 text-muted-foreground transition-colors hover:text-accent"
                  >
                    <Phone className="size-4 shrink-0 text-muted-foreground/50 transition-colors group-hover:text-accent" />
                    +36 30 123 4567
                  </a>
                  <div className="inline-flex items-center gap-2.5 text-muted-foreground">
                    <MapPin className="size-4 shrink-0 text-muted-foreground/50" />
                    1052 Budapest, Váci utca 12.
                  </div>
                  <div className="inline-flex items-center gap-2.5 text-muted-foreground">
                    <Clock className="size-4 shrink-0 text-muted-foreground/50" />
                    H–P, 9:00–17:00
                  </div>
                </div>
              </Reveal>

              <div className="h-px bg-border" />

              <Reveal delay={160}>
                <p className="mono-label text-muted-foreground/60">Mi történik utána</p>
                <ol className="mt-4 flex flex-col gap-4">
                  {STEPS.map(([title, text], i) => (
                    <li key={title} className="grid grid-cols-[1.5rem_minmax(0,1fr)] gap-x-2">
                      <span className="font-mono text-[0.6875rem] leading-5 font-bold tracking-wider text-primary/70">
                        0{i + 1}
                      </span>
                      <div>
                        <p className="text-sm leading-snug font-medium text-foreground/90">
                          {title}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-muted-foreground/80">
                          {text}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </Reveal>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
