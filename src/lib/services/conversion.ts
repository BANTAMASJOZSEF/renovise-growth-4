import { ClipboardList, Filter, Mail } from "lucide-react";
import type { Service } from "./types";

export const funnelLandingPage: Service = {
  slug: "funnel-landing-page",
  name: "Funnel & landing page",
  group: "conversion",
  icon: Filter,
  cardText: "Egy ajánlat, egy oldal, egy gomb. Konverzióra tervezve, nem díszítésre.",
  bullets: [
    "Szolgáltatásonként külön oldal",
    "A/B tesztelt ajánlat-blokkok",
    "Konverziós mérés beállítva",
  ],
  title: "Egy ajánlat, egy oldal,",
  accent: "egy gomb",
  lead: "A hirdetési pénz a rossz oldalon vész el. A funnel egyetlen ajánlatra épül: egy üzenet, egy oldal, egy gomb — és minden lépés mérve.",
  metaTitle: "Funnel és landing page építőiparban — renovise",
  metaDescription:
    "Szolgáltatás-specifikus landoló oldalak építőipari cégeknek: egy ajánlat, egy CTA, bizalmi blokk, A/B teszt és konverziómérés.",
  problemsTitle: "Miért vész el a hirdetési pénz az oldalon",
  problemsLead:
    "A kattintás megvan, a lead nincs. A hiba szinte mindig az oldalon van, nem a hirdetésben.",
  problems: [
    {
      title: "A hirdetés a főoldalra küld",
      text: "A főoldal mindenkinek szól, ezért senkihez. A landoló oldal egy szolgáltatásra és egy vásárlói szándékra szól.",
    },
    {
      title: "Túl sok döntés egyszerre",
      text: "Ha a látogatónak hat dolgot kell kitalálnia, mire eljut a gombig, bezárja az oldalt. A jó funnel egy döntést kér.",
    },
    {
      title: "Nincs utókövetés a nem konvertálóknál",
      text: "Aki nem kért ajánlatot, az nem elveszett — csak nem most dönt. Retargeting és e-mail nélkül viszont tényleg elvész.",
    },
  ],
  includesTitle: "Mit tartalmaz a funnel",
  includesLead: "A hirdetés üzenetétől a beküldött űrlapig, végig mérve.",
  includes: [
    "Szolgáltatás-specifikus landoló oldalak (tetőcsere, homlokzat, generálkivitelezés)",
    "Egy ajánlat, egy CTA, kiszűrt navigáció",
    "Bizalmi blokk: referenciák, garancia, folyamat",
    "Rövid űrlap és hívásgomb, mobilon egy mozdulat",
    "A/B teszt a fő ajánlat-blokkon",
    "Konverziós mérés kampányonként",
    "Köszönő oldal, ami a következő lépést is elmondja",
    "Retargeting-közönség beállítva a nem konvertálókra",
  ],
  processTitle: "Hogyan dolgozunk",
  processLead: "Először az ajánlat, aztán az oldal — fordítva nem működik.",
  process: [
    {
      n: "01",
      title: "Ajánlat",
      text: "Eldöntjük, mit ígérünk: ingyenes felmérés, fix ár vagy 48 órás ajánlat. Ez a funnel magja, minden más ehhez igazodik.",
    },
    {
      n: "02",
      title: "Oldal",
      text: "Megépítjük a landoló oldalt a hirdetés üzenetére hangolva — ugyanaz a szó, ugyanaz az ígéret, ugyanaz a kép.",
    },
    {
      n: "03",
      title: "Teszt",
      text: "Két változat fut, a gyengébbet lecseréljük. A döntés adat alapján születik, nem ízlés alapján.",
    },
  ],
  faq: [
    {
      q: "Mennyi landoló oldal kell?",
      a: "Általában 2–3 a fő szolgáltatásokra. Több oldal több munkát és több mérési zajt jelent, ezért először a legnagyobb volumenű szolgáltatással kezdünk.",
    },
    {
      q: "Kell külön oldal, ha van weboldal?",
      a: "Igen, ha a weboldal nem egyetlen ajánlatra épül. A landoló oldal a hirdetés alá kerül, a weboldal marad a brand-élmény.",
    },
    {
      q: "Miből lesz A/B teszt?",
      a: "Kis dolgokból: az ajánlat szövege, az űrlap hossza, a fő kép, a CTA-felirat. Nem kell két teljes oldalt felépíteni.",
    },
    {
      q: "Mennyi idő alatt látszik eredmény?",
      a: "A konverziós arány 2–4 hét alatt beáll, ha van elég forgalom. Kis forgalomnál lassabb, és lehet, hogy előbb a hirdetésre kell költeni.",
    },
  ],
  related: ["google-hirdeteskezeles", "weboldal-keszites", "urlapok-lead-capture"],
};

export const urlapokLeadCapture: Service = {
  slug: "urlapok-lead-capture",
  name: "Űrlapok & lead capture",
  group: "conversion",
  icon: ClipboardList,
  cardText: "Okos űrlapok, azonnali értesítés, spam-szűrés és forrás-követés.",
  bullets: [
    "Automatikus e-mail és SMS",
    "Forrás- és kampány-követés",
    "Spam- és duplikáció-szűrés",
  ],
  title: "Az űrlap a szűrő,",
  accent: "nem a kerülőút",
  lead: "Az űrlap nem adminisztráció, hanem szűrő: annyit kérdezünk, hogy a komoly érdeklődőt megkülönböztessük a nézelődőtől — de ne annyit, hogy elmenjen.",
  metaTitle: "Űrlapok és lead capture építőiparban — renovise",
  metaDescription:
    "Rövid, több lépéses ajánlatkérő űrlapok építőipari cégeknek: azonnali értesítés, spam-szűrés, forrás-követés és automatikus visszaigazolás.",
  problemsTitle: "Miért hűl ki a lead az első órákban",
  problemsLead: "A lead nem akkor vész el, amikor beküldik — hanem amikor nem történik vele semmi.",
  problems: [
    {
      title: "Túl hosszú űrlap",
      text: "Minden plusz mező elveszít valakit. A munkatípus, a helyszín és az időzítés általában elég az első szűréshez.",
    },
    {
      title: "A lead a spam mappában landol",
      text: "Ha az értesítés nem érkezik meg azonnal, a válaszidő napokra csúszik — és az építőiparban a leggyorsabb válaszadó nyer.",
    },
    {
      title: "Nem tudod, honnan jött",
      text: "Forrás nélkül a hirdetési döntés találgatás. Ugyanaz az űrlap minden csatornán, de a forrás mindig rajta van.",
    },
  ],
  includesTitle: "Mit tartalmaz az űrlaprendszer",
  includesLead: "A kérdésektől az értesítésig, minden lépésen tesztelve.",
  includes: [
    "Rövid, több lépéses űrlap (munkatípus → helyszín → elérhetőség)",
    "Feltételes mezők: felújításnál más, mint tetőcserénél",
    "Azonnali értesítés e-mailben, SMS-ben vagy a CRM-ben",
    "Spam-szűrés és duplikáció-kezelés",
    "Forrás- és kampány-követés (UTM) minden beküldésnél",
    "Köszönő oldal és automatikus visszaigazolás a beküldőnek",
    "Mobilra optimalizált, nagy gombos felület",
    "Hibakezelés: ha valami elromlik, a lead nem tűnik el",
  ],
  processTitle: "Hogyan dolgozunk",
  processLead: "Először a kérdések, aztán a technika — nem fordítva.",
  process: [
    {
      n: "01",
      title: "Kérdések",
      text: "Összeírjuk, mi az a 3–5 adat, ami alapján meg tudod mondani, hogy érdemes-e kiszállni. Minden más a hívásban derül ki.",
    },
    {
      n: "02",
      title: "Felépítés",
      text: "Űrlap, értesítések, köszönő oldal és forrás-követés — egyben, végigtesztelve, hogy ne legyen néma hiba.",
    },
    {
      n: "03",
      title: "Finomhangolás",
      text: "Az első 20–30 beküldés után látjuk, hol állnak meg az emberek, és ott rövidítünk vagy pontosítunk.",
    },
  ],
  faq: [
    {
      q: "Hány mező az ideális?",
      a: "3–5. A név, a telefon, a munkatípus és a helyszín a legtöbb esetben elég; a részleteket a hívásban kérdezed meg.",
    },
    {
      q: "Miért nem elég a sima e-mail értesítés?",
      a: "Mert a gyors válasz nyer. Ha az értesítés azonnal megy, és van emlékeztető, ha nem reagálsz, a válaszidő a töredékére csökken.",
    },
    {
      q: "Kezelitek a spamet?",
      a: "Igen: rejtett mező, sebesség-korlát és duplikáció-szűrés. A botokat kiszűrjük, a valódi embert nem.",
    },
    {
      q: "Működik a meglévő CRM-mel?",
      a: "A legtöbb rendszerhez van kapcsolat. Ha nincs, e-mailben vagy táblázatban is átadjuk a leadeket, hogy ne vesszen el egy sem.",
    },
  ],
  related: ["crm-rendszer", "automatizalas", "funnel-landing-page"],
};

export const emailMarketing: Service = {
  slug: "email-marketing",
  name: "Email marketing",
  group: "conversion",
  icon: Mail,
  cardText:
    "Korábbi ügyfelek, szezonális ajánlatok és referencia-kampányok, amik újra hoznak munkát.",
  bullets: [
    "Automatizált üdvözlő sorozat",
    "Szezonális ajánlat-kampányok",
    "Korábbi ügyfelek újraaktiválása",
  ],
  title: "A régi ügyfelek",
  accent: "a legolcsóbb új munkák",
  lead: "A legolcsóbb új munka a régi ügyfélnél van. Az email marketing ezt hozza vissza: szezonális ajánlatok, referencia-hírlevél, újraaktiválás — nem havi spam.",
  metaTitle: "Email marketing építőipari cégeknek — renovise",
  metaDescription:
    "Szezonális kampányok, referencia-hírlevél és újraaktiváló sorozatok építőipari cégeknek. A régi ügyfelekből új munkák, kevesebb hirdetési költéssel.",
  problemsTitle: "Miért nem hoz munkát a régi ügyfél",
  problemsLead: "A lista általában megvan — csak senki nem ír neki. Ez a három ok miatt.",
  problems: [
    {
      title: "A lista ott van, de nincs használva",
      text: "A korábbi ügyfelek és a meg nem nyert ajánlatok a legjobb közönség, és hónapokig senki nem szól hozzájuk.",
    },
    {
      title: "Csak akkor szólunk, ha kell valami",
      text: "Ha évente egyszer írsz, minden levél hideg levél. A szezonalitás viszont kiszámítható: tavasz előtt homlokzat, ősszel tető.",
    },
    {
      title: "Nincs feliratkozás az oldalon",
      text: "Ha nincs listaépítés, nincs kinek írni. Az oldal a legjobb hely, ahol a látogatót meg lehet kérni.",
    },
  ],
  includesTitle: "Mit tartalmaz az email program",
  includesLead: "Listaépítéstől a szezonális naptárig — nem csak egy hírlevélsablon.",
  includes: [
    "Listaépítés: feliratkozás az oldalon, letölthető árajánlat-útmutató",
    "Üdvözlő sorozat (3 levél) az új feliratkozóknak",
    "Szezonális kampányok: tavaszi homlokzat, őszi tető, év végi felújítás",
    "Referencia-hírlevél: kész munkák, előtte-utána",
    "Újraaktiváló sorozat a 12+ hónapja inaktív ügyfeleknek",
    "Szöveg, design és technikai beállítás (SPF, DKIM, kézbesíthetőség)",
    "Szegmentálás: munkatípus és utolsó vásárlás szerint",
    "Havi riport: megnyitás, kattintás, beérkező ajánlatkérés",
  ],
  processTitle: "Hogyan dolgozunk",
  processLead: "Először a lista, aztán a sorozat, végül a naptár.",
  process: [
    {
      n: "01",
      title: "Lista",
      text: "Összeszedjük, kik vannak: korábbi ügyfelek, ajánlatkérők, feliratkozók. Szegmentáljuk őket munkatípus szerint.",
    },
    {
      n: "02",
      title: "Első sorozat",
      text: "Megírjuk az üdvözlő és az újraaktiváló sorozatot, és beállítjuk a technikai hátteret, hogy a levelek megérkezzenek.",
    },
    {
      n: "03",
      title: "Naptár",
      text: "Havi 1–2 kampány, előre tervezve a szezonhoz igazítva — így nem a kapkodás szül egy-egy levelet.",
    },
  ],
  faq: [
    {
      q: "Nem fogják spamnak nézni?",
      a: "Ha értékes és ritka, nem. Havi 1–2 levél, valódi munkákkal és konkrét ajánlattal — ez nem spam, ez emlékeztető.",
    },
    {
      q: "Honnan lesz listám?",
      a: "A meglévő ügyfelekből, a korábbi ajánlatkérőkből és az oldalra kitett feliratkozásból. Vásárolt listát nem használunk.",
    },
    {
      q: "Milyen rendszert használtok?",
      a: "Olyat, ami a CRM-mel együtt működik, hogy a levél és a lead ugyanabban a rendszerben legyen — ne két külön világ.",
    },
    {
      q: "Rendben van ez GDPR szempontból?",
      a: "Igen: hozzájárulás-alapú lista, kikapcsolási lehetőség minden levélben, és tiszta adatkezelési leírás.",
    },
  ],
  related: ["crm-rendszer", "automatizalas", "facebook-hirdetes"],
};
