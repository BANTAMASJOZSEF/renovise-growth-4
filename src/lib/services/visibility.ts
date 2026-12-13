import { Megaphone, MonitorSmartphone, Search } from "lucide-react";
import type { Service } from "./types";

export const googleHirdeteskezeles: Service = {
  slug: "google-hirdeteskezeles",
  name: "Google hirdetéskezelés",
  group: "visibility",
  icon: Search,
  cardText: "Keresési és Performance Max kampányok, település- és szolgáltatás-szintű célzással.",
  bullets: [
    "Kulcsszó- és versenytárs-kutatás",
    "Település-szintű célzás",
    "Heti riport, havi stratégia",
  ],
  title: "Legyél ott, amikor",
  accent: "valaki árajánlatot kér",
  lead: "Az építőipari vásárló akkor keres, amikor épp aktuális a munka. A Google-hirdetés feladata, hogy pont akkor legyél ott — szolgáltatásra és településre bontva, nem egy nagy kampányban.",
  metaTitle: "Google hirdetéskezelés építőipari cégeknek — renovise",
  metaDescription:
    "Keresési és Performance Max kampányok építőipari cégeknek: kulcsszó-kutatás, település-szintű célzás, konverziómérés és heti riport.",
  problemsTitle: "Mi szivárog el a Google-költésből",
  problemsLead:
    "A Google Ads nem varázslat: ha a struktúra rossz, a pénz elfolyik. Ez a három hiba viszi el a legtöbbet.",
  problems: [
    {
      title: "Egy kampányban fut minden",
      text: "Tetőcsere, felújítás és napelem ugyanabban a hirdetéscsoportban. A kereső megmutatja, melyik hoz ajánlatkérést — csak meg kellene nézni.",
    },
    {
      title: "Drága kattintások rossz szándékra",
      text: "Az „olcsó tetőfedés” és a „tetőfedés ár” két különböző szándék. Az egyik ajánlatkérő, a másik csak nézelődik. Negatív kulcsszavak nélkül mindkettőért fizetsz.",
    },
    {
      title: "Nincs konverziómérés",
      text: "Ha nem tudod, melyik hirdetésből lett telefon vagy űrlap, a következő hónap is ugyanolyan találgatás lesz.",
    },
  ],
  includesTitle: "Mit tartalmaz a hirdetéskezelés",
  includesLead: "A fiók felépítésétől a heti döntésekig — nem csak „beállítjuk és magára hagyjuk”.",
  includes: [
    "Kulcsszó-kutatás: szolgáltatás + település + szándék szerint",
    "Külön keresési kampányok a fő szolgáltatásokra",
    "Performance Max kiegészítés feltöltött képekkel és szolgáltatáslistával",
    "Negatív kulcsszó-lista (állás, ingyen, DIY, „hogyan csináljam”)",
    "Hívás- és útvonal-kiterjesztés, telephely-beállítás",
    "Konverziómérés: űrlap, telefonhívás, WhatsApp",
    "Heti ellenőrzés és havi riport a te számaiddal",
    "Hirdetési fiók a te neveden, nálad maradó előzménnyel",
  ],
  processTitle: "Hogyan dolgozunk",
  processLead: "A struktúra és a mérés számít — a kreatív csak utána jön.",
  process: [
    {
      n: "01",
      title: "Fiókátvizsgálás",
      text: "Ha van meglévő Google Ads fiók, hozzáférés-kéréssel átvesszük, a historikus adatokat megtartva. Nem indítunk mindent nulláról.",
    },
    {
      n: "02",
      title: "Felépítés",
      text: "Kampány- és hirdetéscsoport-struktúra szolgáltatásra bontva, saját hirdetésszövegekkel és landoló oldallal.",
    },
    {
      n: "03",
      title: "Indítás és tanulás",
      text: "Az első 2–3 hét tanulási szakasz: kis büdzsén mérjük, melyik kulcsszó hoz valódi ajánlatkérést.",
    },
    {
      n: "04",
      title: "Skálázás",
      text: "Ami hoz, azt emeljük; ami nem, azt leállítjuk. Ez heti döntés, nem évi.",
    },
  ],
  faq: [
    {
      q: "Mekkora büdzsével induljunk?",
      a: "Építőiparban jellemzően 300 000 Ft/hó hirdetési költéstől van értelme mérhető adatot gyűjteni. Ez alatt a tanulás lassú, és nem lesz elég adat a döntéshez.",
    },
    {
      q: "Mennyi idő alatt jön az első lead?",
      a: "Az első ajánlatkérések általában 2–3 héten belül megjelennek, a stabil, kiszámítható mennyiség 8–12 hét.",
    },
    {
      q: "Kinek a nevén van a hirdetési fiók?",
      a: "A tiéd. Mi hozzáféréssel dolgozunk, így az adat és az előzmény nálad marad, ha valaha máshoz kerül a kezelés.",
    },
    {
      q: "Vállaltok csak hirdetéskezelést?",
      a: "Csak akkor, ha a weboldal és a leadkezelés már elbírja a forgalmat. Ha nem, előbb azt tesszük rendbe — különben a büdzsé a rossz oldalon ég el.",
    },
  ],
  related: ["weboldal-keszites", "funnel-landing-page", "urlapok-lead-capture"],
};

export const facebookHirdetes: Service = {
  slug: "facebook-hirdetes",
  name: "Facebook & Instagram",
  group: "visibility",
  icon: Megaphone,
  cardText: "Lead-kampányok munkafotókkal, referenciákkal és ajánlatkérő űrlapokkal.",
  bullets: [
    "Kreatív-gyártás és tesztelés",
    "Lead-űrlap vagy landing page",
    "Retargeting a látogatókra",
  ],
  title: "Munkafotók, amik",
  accent: "ajánlatkérést hoznak",
  lead: "Az építőiparban a bizalom képpel épül: munkafotó, előtte-utána, kész ház. A Meta-kampányok ezt viszik a hírfolyamba — ajánlatkérő űrlappal a végén.",
  metaTitle: "Facebook hirdetés építőipari cégeknek — renovise",
  metaDescription:
    "Meta lead-kampányok építőipari cégeknek: munkafotókból épített kreatívok, előtte-utána tartalmak, retargeting és ajánlatkérő űrlap.",
  problemsTitle: "Miért lesz drága a Meta-kampány",
  problemsLead:
    "A Meta nem keresés-alapú: itt a kreatív és az ajánlat dönt. Ez a három a leggyakoribb hiba.",
  problems: [
    {
      title: "Katalógusfotók munkafotók helyett",
      text: "Egy valódi állványzat, egy kész tető vagy egy előtte-utána pár többet ad el, mint bármilyen stock kép. Az építőiparban a hitelesség maga a kreatív.",
    },
    {
      title: "Nincs kreatív-utánpótlás",
      text: "Egy hirdetés 2–3 hét után elfárad. Ha nincs új anyag, a költség/lead emelkedik, és a kampány lassan lefullad.",
    },
    {
      title: "A lead eltűnik a kommentekben",
      text: "Az „írtam üzenetet” nem lead. A kampány végén űrlapnak vagy hívásnak kell lennie, különben a válaszidő napokra csúszik.",
    },
  ],
  includesTitle: "Mit tartalmaz a kampánykezelés",
  includesLead: "A kreatívtól a leadig — nem csak a hirdetés bekapcsolásáig.",
  includes: [
    "Kreatív-gyártás a meglévő munkafotókból (előtte-utána, részlet, kész állapot)",
    "Lead-kampány vagy landing page — a cél a tiéd",
    "Retargeting az oldal- és videónézőkre",
    "Közönségépítés: település, érdeklődés, hasonló ügyfelek",
    "Havi 4–8 új kreatív tesztelése",
    "Ajánlat- és üzenetvariánsok tesztje",
    "Komment- és üzenetkezelési javaslat, hogy a lead ne vesszen el",
    "Riport: költés, lead, költség/lead csatornánként",
  ],
  processTitle: "Hogyan dolgozunk",
  processLead: "Először anyag, aztán teszt — a kreatív nélküli kampány pénzkidobás.",
  process: [
    {
      n: "01",
      title: "Anyaggyűjtés",
      text: "Végigmegyünk a meglévő fotókon és videókon. Ha kell, egy fél napos forgatási tervet állítunk össze a következő munkára.",
    },
    {
      n: "02",
      title: "Kreatív-teszt",
      text: "3–4 hirdetésváltozat indul párhuzamosan, kis büdzsén. Két hét után látszik, melyik szög és melyik ajánlat működik.",
    },
    {
      n: "03",
      title: "Skálázás és frissítés",
      text: "A nyertes kreatív kap több büdzsét, a fáradókat lecseréljük. A kampány így nem fullad le a harmadik héten.",
    },
  ],
  faq: [
    {
      q: "Kell saját fotó a kampányhoz?",
      a: "Nagyon hasznos. Ha nincs elég, segítünk összeállítani egy fél napos forgatási tervet a következő munkához — a telefonos fotó is elég, ha jó a fény.",
    },
    {
      q: "Meta vagy Google előbb?",
      a: "Ha a szolgáltatásra keresnek (tetőcsere, nyílászáró), a Google előbb hoz ajánlatkérést. Ha a vásárló még nem tudja, kit hívjon, a Meta épít ismertséget.",
    },
    {
      q: "Mennyi a minimum büdzsé?",
      a: "A kreatív-teszthez érdemes 150–200 000 Ft/hó költéssel indulni, hogy legyen mérhető adat. Ez alatt nem tudunk dönteni, csak tippelni.",
    },
    {
      q: "Kezelitek a kommenteket is?",
      a: "A hirdetés alatti kommentekre adunk válasz-sablonokat, de a napi ügyfélkommunikáció nálad marad — az a legjobb leadforrás.",
    },
  ],
  related: ["weboldal-keszites", "funnel-landing-page", "email-marketing"],
};

export const weboldalKeszites: Service = {
  slug: "weboldal-keszites",
  name: "Weboldal készítés",
  group: "visibility",
  icon: MonitorSmartphone,
  cardText: "Gyors, mobil-first oldal, ami referenciát mutat, bizalmat épít és ajánlatot kér.",
  bullets: [
    "Építőipari referenciastruktúra",
    "Technikai SEO alapok",
    "Ajánlatkérő űrlap és hívásgomb",
  ],
  title: "Egy oldal, ami",
  accent: "ajánlatot kér, nem csak mutat",
  lead: "Az építőipari weboldal egyetlen dolga: hogy aki ránéz, elhiggye, hogy jó munkát végzel — és kérjen ajánlatot. Gyors, mobil-first, referencia-központú.",
  metaTitle: "Weboldal készítés építőipari cégeknek — renovise",
  metaDescription:
    "Gyors, mobil-first építőipari weboldal: referencia-galéria, szolgáltatás-aloldalak, ajánlatkérő űrlap, technikai SEO és konverziómérés.",
  problemsTitle: "Miért nem kér ajánlatot a látogató",
  problemsLead:
    "A legtöbb építőipari oldal szép, de nem vezet sehova. Ez a három hiba viszi el a látogatót.",
  problems: [
    {
      title: "Szép, de nem kér semmit",
      text: "Ha nincs minden szekcióban egyértelmű következő lépés, a látogató elmegy a versenytárshoz, aki kért egy telefont.",
    },
    {
      title: "Lassú, mobilon szétesik",
      text: "A forgalom nagy része telefonról jön. Három másodperc feletti betöltésnél a látogatók jelentős része elmegy, mielőtt bármit látna.",
    },
    {
      title: "Nincs referencia, csak szöveg",
      text: "Építőiparban a kész munkák fotói a legfontosabb bizonyítékok. Szöveggel nem lehet bizalmat építeni — képpel igen.",
    },
  ],
  includesTitle: "Mit tartalmaz az oldal",
  includesLead:
    "Nem sablon, nem page builder — egy oldal, ami a te munkáidat mutatja meg a legjobban.",
  includes: [
    "Egyedi design a brand-hez, sablon nélkül",
    "Mobil-first felépítés, gyors betöltés",
    "Referencia-galéria munkatípus szerint",
    "Szolgáltatás-aloldalak a keresőnek és a hirdetésnek",
    "Ajánlatkérő űrlap és kattintható hívásgomb",
    "Technikai SEO alapok: meta, sitemap, schema, tiszta URL-ek",
    "Analitika és konverziómérés beállítva",
    "Szerkeszthető tartalom: referenciát te is tudsz feltenni",
  ],
  processTitle: "Hogyan dolgozunk",
  processLead: "Tartalom, design, élesítés — utána még két hét figyelés a valós adatokon.",
  process: [
    {
      n: "01",
      title: "Tartalom és struktúra",
      text: "Összeszedjük a szolgáltatásokat, a referenciákat és a leggyakoribb kérdéseket. Ez lesz az oldal váza.",
    },
    {
      n: "02",
      title: "Design és szöveg",
      text: "Megtervezzük a kulcsoldalakat, és megírjuk a szövegeket a te hangodon — nem ügynökségi sablonnal.",
    },
    {
      n: "03",
      title: "Építés és mérés",
      text: "Fejlesztés, tartalomfeltöltés, analitika, majd élesítés. Utána két hétig figyeljük a valós viselkedést.",
    },
  ],
  faq: [
    {
      q: "Mennyi idő egy oldal elkészítése?",
      a: "Egy 5–8 oldalas építőipari oldal jellemzően 3–5 hét, ha a tartalom (fotók, szolgáltatáslista) időben megvan.",
    },
    {
      q: "Meglévő oldalunk van. Át kell építeni?",
      a: "Nem feltétlenül. Ha gyors, mobilbarát és van rajta tiszta ajánlatkérő útvonal, arra építünk. Ha nem, megmutatjuk a három legdrágább hibát.",
    },
    {
      q: "Ki írja a szövegeket?",
      a: "Mi. Interjú alapján, a te szavaiddal — nem fordítunk sablonszöveget, mert az minden oldalon ugyanúgy hangzik.",
    },
    {
      q: "Van hozzá karbantartás?",
      a: "Az oldal a tiéd. Ha szeretnéd, havi kis csomagban frissítjük a referenciákat és a szezonális ajánlatokat.",
    },
  ],
  related: ["funnel-landing-page", "google-hirdeteskezeles", "urlapok-lead-capture"],
};
