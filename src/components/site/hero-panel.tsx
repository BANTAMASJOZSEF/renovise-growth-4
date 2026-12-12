import { ArrowUpRight, Check, Loader2, Sparkles } from "lucide-react";

const BARS = [34, 52, 44, 66, 58, 78, 96];

export function HeroPanel() {
  return (
    <div className="relative">
      <div className="relative overflow-hidden rounded-[1.75rem] border border-border bg-night/70 p-3 shadow-[var(--shadow-elegant)] sm:p-5">
        <div className="pointer-events-none absolute inset-0 aurora opacity-40" />
        <div className="pointer-events-none absolute inset-0 dot-grid opacity-30" />

        <div className="relative mb-3 flex items-center justify-between gap-3 px-1">
          <span className="mono-label text-muted-foreground">
            Minta riport · szemléltető adatok
          </span>
          <span className="mono-label text-muted-foreground/60">renovise</span>
        </div>

        <div className="relative grid gap-3 sm:gap-4 lg:grid-cols-12">
          {/* leads stat */}
          <div className="rounded-2xl border border-border bg-card/85 p-5 backdrop-blur lg:col-span-4">
            <p className="mono-label text-muted-foreground">Ajánlatkérés · ez a hónap</p>
            <p className="mt-3 font-display text-5xl font-semibold tracking-tight text-foreground">
              148
            </p>
            <div className="mt-5 flex h-20 items-end gap-1.5">
              {BARS.map((h, i) => (
                <div
                  key={i}
                  className={
                    i === BARS.length - 1
                      ? "flex-1 rounded-t-sm bg-linear-to-t from-primary to-brand-glow"
                      : "flex-1 rounded-t-sm bg-foreground/15"
                  }
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
            <p className="mt-4 flex items-center gap-1.5 text-xs text-muted-foreground">
              <ArrowUpRight className="size-3.5 text-accent" />
              <span className="font-semibold text-accent">+34%</span> az előző hónaphoz
            </p>
          </div>

          {/* campaign run */}
          <div className="rounded-2xl border border-border bg-card/85 p-5 backdrop-blur lg:col-span-5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-xl bg-primary/15 text-accent">
                  <Sparkles className="size-4" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    Google Ads · példa kampány
                  </p>
                  <p className="text-xs text-muted-foreground">Kampány #4 218 · szemléltető adat</p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-2.5 py-1">
                <span className="size-1.5 animate-pulse-soft rounded-full bg-accent" />
                <span className="mono-label text-accent">Aktív</span>
              </span>
            </div>

            <ul className="mt-5 flex flex-col gap-3">
              {[
                ["Kulcsszó: „generálkivitelezés Budapest”", "0.8s"],
                ["Hirdetés megjelenítve · 1 240", "2.1s"],
                ["Landing page betöltve · 1,2s", "0.4s"],
              ].map(([label, time]) => (
                <li key={label} className="flex items-center gap-3">
                  <span className="grid size-5 shrink-0 place-items-center rounded-full bg-accent/15 text-accent">
                    <Check className="size-3" strokeWidth={3} />
                  </span>
                  <span className="flex-1 text-sm text-foreground/85">{label}</span>
                  <span className="mono-label text-muted-foreground">{time}</span>
                </li>
              ))}
              <li className="flex items-center gap-3">
                <span className="grid size-5 shrink-0 place-items-center rounded-full border border-border text-muted-foreground">
                  <Loader2 className="size-3 animate-spin" />
                </span>
                <span className="flex-1 text-sm text-foreground/85">
                  Ajánlatkérés rögzítve a CRM-ben
                </span>
                <span className="mono-label text-muted-foreground">…</span>
              </li>
            </ul>

            <div className="mt-5 border-t border-border pt-4">
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">3 / 4 lépés</span>
                <span className="font-semibold text-foreground">Átlagos CPL 1 850 Ft</span>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-foreground/10">
                <div className="h-full w-3/4 rounded-full bg-linear-to-r from-primary to-brand-glow" />
              </div>
            </div>
          </div>

          {/* lead notification */}
          <div className="rounded-2xl border border-border bg-card/85 p-5 backdrop-blur lg:col-span-3">
            <div className="flex items-center gap-3">
              <span className="grid size-9 place-items-center rounded-full bg-linear-to-br from-primary to-brand-glow text-xs font-bold text-primary-foreground">
                PL
              </span>
              <div>
                <p className="text-sm font-semibold text-foreground">Új ajánlatkérés</p>
                <p className="text-xs text-muted-foreground">Példa lead · 2 perccel ezelőtt</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-foreground/85">
              Budapest, XI. ker. · 120 m² tetőcsere, 2 héten belül.
            </p>
            <div className="mt-4 flex gap-2">
              <span className="gradient-button flex-1 rounded-full py-2 text-center text-xs font-semibold text-primary-foreground">
                Visszahívás
              </span>
              <span className="flex-1 rounded-full border border-border py-2 text-center text-xs font-semibold text-foreground">
                Ajánlat
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* floating badge */}
      <div className="absolute -bottom-5 left-4 hidden items-center gap-3 rounded-2xl border border-border bg-night/90 px-4 py-3 backdrop-blur-xl sm:flex">
        <span className="mono-label text-muted-foreground">Költség / lead</span>
        <span className="font-display text-lg font-semibold text-foreground">1 850 Ft</span>
        <span className="rounded-full bg-accent/15 px-2 py-0.5 text-xs font-semibold text-accent">
          −22%
        </span>
      </div>
    </div>
  );
}
