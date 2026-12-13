import type { LucideIcon } from "lucide-react";

export type ServiceGroupKey = "visibility" | "conversion" | "system";

export type ServiceStep = { n: string; title: string; text: string };
export type ServiceFaq = { q: string; a: string };

export type Service = {
  slug: string;
  name: string;
  group: ServiceGroupKey;
  icon: LucideIcon;
  /** Short line used on the homepage grid. */
  cardText: string;
  /** Three quick bullets used on the services listing cards. */
  bullets: string[];
  /** h1 first line. */
  title: string;
  /** h1 second line, rendered with the brand gradient. */
  accent: string;
  lead: string;
  metaTitle: string;
  metaDescription: string;
  problemsTitle: string;
  problemsLead: string;
  problems: { title: string; text: string }[];
  includesTitle: string;
  includesLead: string;
  includes: string[];
  processTitle: string;
  processLead: string;
  process: ServiceStep[];
  faq: ServiceFaq[];
  related: string[];
};

export type ServiceGroup = {
  key: ServiceGroupKey;
  label: string;
  shortLabel: string;
  title: string;
  text: string;
};

export const SERVICE_GROUPS: ServiceGroup[] = [
  {
    key: "visibility",
    label: "01 · Láthatóság",
    shortLabel: "Láthatóság",
    title: "Hogy megtaláljanak, amikor keresnek",
    text: "Az építőipari vásárló akkor dönt, amikor épp felújít. A mi dolgunk, hogy pont akkor legyél ott a találati listán és a hírfolyamban.",
  },
  {
    key: "conversion",
    label: "02 · Konverzió",
    shortLabel: "Konverzió",
    title: "Hogy a látogatóból ajánlatkérés legyen",
    text: "A hirdetési pénz a rossz oldalon vész el. Egy ajánlat, egy oldal, egy gomb — és minden lépés mérve.",
  },
  {
    key: "system",
    label: "03 · Rendszer",
    shortLabel: "Rendszer",
    title: "Hogy egy ajánlatkérés se hűljön ki",
    text: "Az építőiparban a leggyorsabb válaszadó nyer. A rendszer addig dolgozik, amíg valaki fel nem veszi a telefont.",
  },
];
