import { useState } from "react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export type FaqItem = { q: string; a: string };

export function FaqAccordion({ items, tone = "ink" }: { items: FaqItem[]; tone?: "ink" | "light" }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="flex flex-col gap-3">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div
            key={item.q}
            className={cn(
              "overflow-hidden rounded-2xl border transition-colors",
              tone === "ink"
                ? "border-hairline bg-paper"
                : "border-border bg-card/50",
              isOpen && (tone === "ink" ? "bg-paper" : "bg-card/80"),
            )}
          >
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
            >
              <span
                className={cn(
                  "text-base font-semibold sm:text-lg",
                  tone === "ink" ? "text-paper-foreground" : "text-foreground",
                )}
              >
                {item.q}
              </span>
              <span
                className={cn(
                  "grid size-8 shrink-0 place-items-center rounded-full border transition-transform duration-300",
                  tone === "ink"
                    ? "border-hairline text-paper-foreground"
                    : "border-border text-foreground",
                  isOpen && "rotate-45",
                )}
              >
                <Plus className="size-4" />
              </span>
            </button>
            <div
              className={cn(
                "grid transition-[grid-template-rows,opacity] duration-400 ease-out",
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
              )}
            >
              <div className="overflow-hidden">
                <p
                  className={cn(
                    "px-5 pb-6 text-sm leading-relaxed sm:px-6",
                    tone === "ink" ? "text-ink-muted" : "text-muted-foreground",
                  )}
                >
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
