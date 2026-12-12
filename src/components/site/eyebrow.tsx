import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Eyebrow({
  children,
  tone = "light",
  className,
}: {
  children: ReactNode;
  tone?: "light" | "ink";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2.5 rounded-full border px-3 py-1.5",
        tone === "light"
          ? "border-border bg-card/60 text-muted-foreground"
          : "border-hairline bg-paper-foreground/5 text-ink-muted",
        className,
      )}
    >
      <span className="relative flex size-1.5">
        <span className="absolute inset-0 animate-pulse-soft rounded-full bg-accent" />
        <span className="relative size-1.5 rounded-full bg-accent" />
      </span>
      <span className="mono-label">{children}</span>
    </div>
  );
}
