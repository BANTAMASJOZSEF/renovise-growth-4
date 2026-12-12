import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "ghost" | "ink" | "paper";

const variants: Record<Variant, string> = {
  primary: "gradient-button text-primary-foreground",
  outline: "border border-border bg-card/40 text-foreground hover:bg-card/80 backdrop-blur",
  ghost: "text-foreground hover:text-accent",
  ink: "gradient-ink text-paper",
  /* Secondary action on the light paper sections: readable, brand-tinted. */
  paper:
    "shadow-quiet border border-brand-deep/35 bg-brand-deep/[0.08] text-brand-deep hover:-translate-y-0.5 hover:border-brand-deep/60 hover:bg-brand-deep/[0.14]",
};

const base =
  "group inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

function Inner({ children, arrow }: { children: ReactNode; arrow: boolean }) {
  return (
    <>
      <span>{children}</span>
      {arrow ? (
        <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      ) : null}
    </>
  );
}

export function ArrowButton({
  to,
  href,
  children,
  variant = "primary",
  arrow = true,
  className,
}: {
  to?: string;
  href?: string;
  children: ReactNode;
  variant?: Variant;
  arrow?: boolean;
  className?: string;
}) {
  const cls = cn(base, variants[variant], className);

  if (to) {
    return (
      <Link to={to} className={cls}>
        <Inner arrow={arrow}>{children}</Inner>
      </Link>
    );
  }
  return (
    <a href={href ?? "#"} className={cls}>
      <Inner arrow={arrow}>{children}</Inner>
    </a>
  );
}
