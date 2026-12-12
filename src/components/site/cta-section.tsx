import { ArrowButton } from "./arrow-button";
import { Reveal } from "./reveal";

export function CtaSection({
  title = "Nézzük meg, hol veszíted el az ajánlatkéréseket",
  text = "30 perc, képernyőmegosztás, konkrét lista arról, mit érdemes először rendbe tenni. Nincs kötelezettség.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-background px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-border bg-night px-6 py-16 text-center sm:px-16 sm:py-24">
            <div className="pointer-events-none absolute inset-0 aurora opacity-45" />
            <div className="pointer-events-none absolute inset-0 dot-grid opacity-25" />
            <div className="relative">
              <h2 className="mx-auto max-w-2xl text-4xl leading-[1.05] font-semibold text-foreground sm:text-6xl">
                {title}
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
                {text}
              </p>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
                <ArrowButton to="/kapcsolat" variant="primary">
                  Ingyenes auditot kérek
                </ArrowButton>
                <ArrowButton to="/esettanulmanyok" variant="outline">
                  Eredmények megtekintése
                </ArrowButton>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
