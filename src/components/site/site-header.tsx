import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { Logo } from "./logo";
import { ArrowButton } from "./arrow-button";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/szolgaltatasok", label: "Szolgáltatások" },
  { to: "/esettanulmanyok", label: "Esettanulmányok" },
  { to: "/rolunk", label: "Rólunk" },
  { to: "/kapcsolat", label: "Kapcsolat" },
] as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled || open
          ? "border-b border-border bg-night/85 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <Link to="/" aria-label="renovise — kezdőlap" className="shrink-0">
          <Logo className="h-6 sm:h-7" />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-card/60 hover:text-foreground"
              activeProps={{ className: "text-foreground bg-card/60" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ArrowButton to="/kapcsolat" variant="primary" className="px-5 py-2.5">
            Ingyenes audit
          </ArrowButton>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Menü bezárása" : "Menü megnyitása"}
          aria-expanded={open}
          className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-card/50 text-foreground lg:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      <div
        className={cn(
          "overflow-hidden border-border bg-night/95 backdrop-blur-xl transition-[max-height,opacity] duration-500 lg:hidden",
          open ? "max-h-96 border-t opacity-100" : "max-h-0 opacity-0",
        )}
      >
        <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-4 sm:px-8">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="rounded-xl px-3 py-3 text-base font-medium text-muted-foreground transition-colors hover:bg-card/60 hover:text-foreground"
              activeProps={{ className: "text-foreground bg-card/60" }}
            >
              {item.label}
            </Link>
          ))}
          <ArrowButton to="/kapcsolat" className="mt-2 w-full">
            Ingyenes audit
          </ArrowButton>
        </nav>
      </div>
    </header>
  );
}
