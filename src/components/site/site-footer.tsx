import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "./logo";

const COLUMNS = [
  {
    title: "Szolgáltatások",
    links: [
      { label: "Google hirdetés", to: "/szolgaltatasok" },
      { label: "Facebook hirdetés", to: "/szolgaltatasok" },
      { label: "Weboldal készítés", to: "/szolgaltatasok" },
      { label: "CRM rendszer", to: "/szolgaltatasok" },
      { label: "Automatizálás", to: "/szolgaltatasok" },
    ],
  },
  {
    title: "Ügynökség",
    links: [
      { label: "Rólunk", to: "/rolunk" },
      { label: "Esettanulmányok", to: "/esettanulmanyok" },
      { label: "Kapcsolat", to: "/kapcsolat" },
    ],
  },
] as const;

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-border bg-night">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary/60 to-transparent" />
      <div className="mx-auto max-w-7xl px-5 pt-16 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.1fr]">
          <div>
            <Logo className="h-7" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Építőipari cégek marketingje, egy rendszerben: hirdetés, weboldal, funnel, CRM és
              automatizált utánkövetés.
            </p>
            <div className="mt-6 flex flex-col gap-2.5 text-sm text-muted-foreground">
              <a
                href="mailto:hello@renovise.hu"
                className="inline-flex items-center gap-2.5 transition-colors hover:text-foreground"
              >
                <Mail className="size-4 text-accent" /> hello@renovise.hu
              </a>
              <a
                href="tel:+36301234567"
                className="inline-flex items-center gap-2.5 transition-colors hover:text-foreground"
              >
                <Phone className="size-4 text-accent" /> +36 30 123 4567
              </a>
              <span className="inline-flex items-center gap-2.5">
                <MapPin className="size-4 text-accent" /> 1052 Budapest, Váci utca 12.
              </span>
            </div>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="mono-label text-muted-foreground">{col.title}</h3>
              <ul className="mt-4 flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-sm text-foreground/80 transition-colors hover:text-accent"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="mono-label text-muted-foreground">Kezdjük itt</h3>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              30 perces ingyenes audit: átnézzük a hirdetéseidet, a weboldaladat és a
              leadkezelésedet.
            </p>
            <Link
              to="/kapcsolat"
              className="group mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Auditot kérek
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-border py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} renovise. Minden jog fenntartva.</p>
          <div className="flex gap-5">
            <a href="#" className="transition-colors hover:text-foreground">
              Adatvédelem
            </a>
            <a href="#" className="transition-colors hover:text-foreground">
              ÁSZF
            </a>
            <a href="#" className="transition-colors hover:text-foreground">
              Impresszum
            </a>
          </div>
        </div>
      </div>

      <div
        aria-hidden
        className="pointer-events-none select-none px-5 pb-2 sm:px-8"
        style={{
          maskImage: "linear-gradient(to bottom, black 10%, transparent 92%)",
        }}
      >
        <div className="mx-auto max-w-7xl">
          <span className="block bg-linear-to-b from-foreground/12 to-foreground/0 bg-clip-text font-display text-[18vw] leading-[0.78] font-semibold tracking-tighter text-transparent">
            renovise
          </span>
        </div>
      </div>
    </footer>
  );
}
