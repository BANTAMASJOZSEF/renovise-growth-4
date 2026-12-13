import { Database, Target, Workflow } from "lucide-react";
import type { Service } from "./types";

export const marketingStrategia: Service = {
  slug: "marketing-strategia",
  name: "Marketing stratégia",
  group: "system",
  icon: Target,
  cardText:
    "Pozicionálás, célpiac és üzenet építőipari cégeknek. 90 napos terv, nem 90 oldalas dokumentum.",
  bullets: [
    "Pozicionálás és üzenet",
    "Büdzsé-allokáció csatornánként",
    "Negyedéves célok és KPI-ok",
  ],
  title: "Előbb a terv,",
  accent: "aztán a költés",
  lead: "Mielőtt bármit hirdetünk, tisztázzuk: melyik szolgáltatásra, melyik településen, mekkora büdzsével érdemes menni. A stratégia nálunk egy 90 napos terv, nem 90 oldalas dokumentum.",
  metaTitle: "Marketing stratégia építőipari cégeknek — renovise",
  metaDescription:
    "Pozicionálás, célpiac, szolgáltatás- és településprioritás, büdzsé-terv. 90 napos építőipari marketing terv, nem 90 oldalas dokumentum.",
  problemsTitle: "Amiért a legtöbb hirdetés pénzt éget el",
  problemsLead:
    "Nem a hirdetési felület a hiba, hanem a döntés hiánya mögötte. Ez a három a leggyakoribb.",
  problems: [
    {
      title: "Minden szolgáltatás ugyanabban a kampányban",
      text: "A tetőcsere és a fürdőfelújítás nem ugyanaz a vásárló, nem ugyanaz a büdzsé és nem ugyanaz az időzítés. Ha egy kampányban van minden, a költés szétkenődik.",
    },
    {
      title: "Nincs döntés a településekről",
      text: "Egy 40 km-es vonzáskörzetben más a verseny, mint a fővárosban. Ezt papíron kell eldönteni — nem érzésre, és nem abból, hogy „mindenhol hirdetünk”.",
    },
    {
      title: "A riport számokat mutat, de nem döntést",
      text: "Attól, hogy van tizenkét riport, még nem tudod, mit csinálj jövő hónapban. A stratégia pontosan ezt a hiányzó lépést pótolja.",
    },
  ],
  includesTitle: "Mit kapsz a 90 napos tervben",
  includesLead: "Egy oldal, amit a csapat is ért, és amiből a következő hónapokban dolgozunk.",
  includes: [
    "Pozicionálás: miben vagy jobb a szomszéd kivitelezőnél",
    "Ideális ügyfélprofil: munkatípus, értékhatár, döntési idő",
    "Szolgáltatás-prioritás: mit hirdetünk először",
    "Település- és körzet-prioritás",
    "Csatorna- és büdzsé-allokáció negyedévre",
    "Üzenet és bizonyíték: mit mondunk, mivel támasztjuk alá",
    "90 napos ütemterv mérföldkövekkel és KPI-okkal",
    "Mérési terv: melyik számot honnan vesszük",
  ],
  processTitle: "Hogyan dolgozunk",
  processLead: "Három egyeztetés, utána van egy terv, amit nem kell újraértelmezni.",
  process: [
    {
      n: "01",
      title: "Helyzetkép",
      text: "Végigmegyünk a jelenlegi hirdetéseken, az oldalon és a leadkezelésen. Megnézzük, mi történik a beérkező ajánlatkérésekkel.",
    },
    {
      n: "02",
      title: "Döntések",
      text: "Kiválasztjuk, melyik 2–3 szolgáltatásra és melyik településekre megyünk először. A többit tudatosan későbbre tesszük.",
    },
    {
      n: "03",
      title: "Terv",
      text: "Egy oldalas, 90 napos ütemterv: mi történik az első héten, az első hónapban és a harmadik hónap végére.",
    },
  ],
  faq: [
    {
      q: "Mennyi idő alatt készül el a stratégia?",
      a: "Két-három egyeztetés, jellemzően 1–2 hét. Nem készítünk 90 oldalas dokumentumot, mert azt senki nem használja.",
    },
    {
      q: "Kell hozzá meglévő adat?",
      a: "Hasznos, de nem kötelező. Ha van korábbi hirdetési vagy weboldal-adat, abból indulunk; ha nincs, a piaccal és a versenytársakkal kezdjük.",
    },
    {
      q: "Mi van, ha később mást akarunk hirdetni?",
      a: "A terv negyedévente frissül. A prioritás nem kőbe vésett — csak legyen írásban, hogy lássuk, min változtatunk.",
    },
    {
      q: "Csak stratégiát lehet kérni?",
      a: "Igen, de a legtöbb ügyfélnél a stratégia után jön a rendszerépítés. Különben a jó terv is a rossz oldalon fut ki.",
    },
  ],
  related: ["weboldal-keszites", "google-hirdeteskezeles", "crm-rendszer"],
};

export const crmRendszer: Service = {
  slug: "crm-rendszer",
  name: "CRM rendszer",
  group: "system",
  icon: Database,
  cardText: "Minden ajánlatkérés egy helyen, pipeline-mal, emlékeztetőkkel és riportokkal.",
  bullets: [
    "Építőiparra szabott pipeline",
    "Ajánlat- és dokumentumkezelés",
    "Csapat- és teljesítmény-riportok",
  ],
  title: "Minden ajánlatkérés",
  accent: "egy helyen, senki nem felejt",
  lead: "Az építőiparban a leggyorsabb válaszadó nyer. A CRM az a hely, ahol minden ajánlatkérés látszik, felelőssel, határidővel és állapottal — hogy senki ne hűljön ki.",
  metaTitle: "CRM rendszer építőipari cégeknek — renovise",
  metaDescription:
    "Építőiparra szabott CRM: ajánlatkérés → ajánlat → szerződés pipeline, emlékeztetők, ajánlatkezelés és forrás-riport egy helyen.",
  problemsTitle: "Miért tűnik el a lead nyom nélkül",
  problemsLead: "Nem az a baj, hogy nincs elég lead — hanem hogy a meglévő sem látszik.",
  problems: [
    {
      title: "A leadek e-mailben, Messengerben és fejben élnek",
      text: "Ami nincs egy helyen, az elfelejtődik. Ez a legdrágább hiba az egész rendszerben, mert a lead már megvolt.",
    },
    {
      title: "Nincs következő lépés",
      text: "Az ajánlat kiment, de senki nem tudja, mikor kell utánakérdezni. A döntés nem elutasítás volt — csak csend.",
    },
    {
      title: "Nincs visszamérés",
      text: "Ha nem tudod, melyik csatornából lett szerződés, a marketing nem optimalizálható. Csak költesz, és reménykedsz.",
    },
  ],
  includesTitle: "Mit tartalmaz a CRM-beállítás",
  includesLead: "A folyamatodhoz szabva, nem egy sablonhoz, amit majd átalakítgatunk.",
  includes: [
    "Építőiparra szabott pipeline: ajánlatkérés → felmérés → ajánlat → egyeztetés → szerződés → kivitelezés",
    "Automatikus lead-bevitel az űrlapokból és hirdetésekből",
    "Ajánlat- és dokumentumkezelés egy helyen",
    "Feladat- és emlékeztető-logika (utánakérdezés 2 és 7 nap után)",
    "Csapat- és teljesítmény-riport: ki mennyit visz",
    "Forrás-riport: csatorna → ajánlatkérés → szerződés",
    "Mobil használat a helyszínen, felmérés közben",
    "Betanítás a csapatnak, hogy tényleg használják",
  ],
  processTitle: "Hogyan dolgozunk",
  processLead: "A rendszer a te folyamatodat követi — nem fordítva.",
  process: [
    {
      n: "01",
      title: "Folyamatfeltérképezés",
      text: "Végigvesszük, hogyan lesz az érdeklődőből szerződés nálad. A CRM ezt a folyamatot követi, nem egy sablont.",
    },
    {
      n: "02",
      title: "Beállítás",
      text: "Pipeline, mezők, automatizmusok, jogosultságok. Meglévő adatot átemeljük, ha van — nem kezdünk üres lappal.",
    },
    {
      n: "03",
      title: "Betanítás",
      text: "A csapat egy 60 perces sessionben megtanulja a napi használatot. A rendszer csak akkor működik, ha használják.",
    },
  ],
  faq: [
    {
      q: "Melyik CRM-et használjátok?",
      a: "Olyat, ami a folyamatodhoz illik, és nem kell hozzá fejlesztő. Meglévő rendszeredhez is kapcsolódunk, ha az már működik.",
    },
    {
      q: "Mennyi adminisztráció ez a csapatnak?",
      a: "Napi 2–3 perc, ha jól van beállítva. A rosszul beállított CRM a legjobb kifogás arra, hogy senki ne használja.",
    },
    {
      q: "Átvihető a korábbi adat?",
      a: "A legtöbb esetben igen: táblázatból, e-mailből vagy a régi rendszerből. Előbb megnézzük, mi hasznos, és csak azt visszük át.",
    },
    {
      q: "Kell hozzá külön szoftver-előfizetés?",
      a: "Igen, a CRM-nek van licence-díja, és az a tiéd — nem nálunk marad. A beállítás és a betanítás a mi munkánk.",
    },
  ],
  related: ["urlapok-lead-capture", "automatizalas", "email-marketing"],
};

export const automatizalas: Service = {
  slug: "automatizalas",
  name: "Automatizálás",
  group: "system",
  icon: Workflow,
  cardText: "Automatikus e-mail, SMS és visszahívás-emlékeztető — hogy egy lead se hűljön ki.",
  bullets: [
    "Többcsatornás utánkövetés",
    "Feladat- és emlékeztető-logika",
    "Integráció a meglévő eszközökkel",
  ],
  title: "A rendszer akkor is dolgozik,",
  accent: "amikor te a tetőn vagy",
  lead: "Az automatizálás nem robotizálás: csak annyi, hogy a rendszer akkor is lépjen, amikor te dolgozol. Visszaigazolás, emlékeztető, utánkövetés — emberi hangon.",
  metaTitle: "Marketing automatizálás építőiparban — renovise",
  metaDescription:
    "Automatikus visszaigazolás, utánkövetési sorozat és ajánlat-emlékeztető építőipari cégeknek. Egy lead se hűljön ki a csendben.",
  problemsTitle: "Mi csúszik el, ha minden kézi",
  problemsLead: "Nem a munka hiányzik, hanem az idő. Ez a három lép el a legtöbb munkát.",
  problems: [
    {
      title: "A válasz két napot csúszik",
      text: "Az első órákban hívott lead konverziója sokszorosa a két nap után hívotténak. Ez nem marketing, hanem válaszidő.",
    },
    {
      title: "Az ajánlat után csend",
      text: "A legtöbb elveszett munka nem árkérdés, hanem elfelejtett utánakérdezés. A döntés hetekig húzódik, és közben mást hívnak.",
    },
    {
      title: "Minden manuális",
      text: "Ha minden e-mailt kézzel írsz, a hét végére nem marad idő a tényleges munkára — és a rendszer a legfontosabb ügyféllel szemben csődöl be.",
    },
  ],
  includesTitle: "Mit állítunk be",
  includesLead: "Öt-hat szabály, ami a legtöbb elveszett leadet visszahozza.",
  includes: [
    "Azonnali visszaigazolás a beküldőnek (e-mail / SMS)",
    "Belső értesítés és feladat a felelősnek",
    "Utánkövetési sorozat: 2 nap, 7 nap, 21 nap — ha nincs válasz",
    "Ajánlat-emlékeztető a döntés előtti napokra",
    "Szezonális újraaktiváló sorozat a régi ügyfeleknek",
    "Integráció a meglévő eszközökkel (naptár, számlázás, telefon)",
    "Kilépési lehetőség minden sorozatból, egy kattintással",
    "Hibafigyelés: ha valami elakad, azt látjuk, nem a lead",
  ],
  processTitle: "Hogyan dolgozunk",
  processLead: "Először a szabályok papíron, aztán a szoftver — így nem lesz szemét.",
  process: [
    {
      n: "01",
      title: "Szabályok",
      text: "Listázzuk, milyen esemény után mi történjen. Ez a terv, nem a szoftver — a szoftver csak végrehajtja.",
    },
    {
      n: "02",
      title: "Építés",
      text: "Beállítjuk a sorozatokat, megírjuk a szövegeket a te hangodon, és végigteszteljük a teljes utat.",
    },
    {
      n: "03",
      title: "Figyelés",
      text: "Az első hetekben ellenőrizzük, hogy nem megy-e ki hibaüzenet, és hogy a leadek valóban kapnak választ.",
    },
  ],
  faq: [
    {
      q: "Nem lesz személytelen?",
      a: "A szövegeket a te hangodon írjuk, és az emberi hívás marad a lényeg. Az automatizálás csak azt biztosítja, hogy ne maradjon el.",
    },
    {
      q: "Hány e-mail megy ki egy leadnek?",
      a: "Jellemzően 2–4 az első három hétben, ha nem reagál. Ez nem spam: egy érdeklődőnek szól, aki ajánlatot kért.",
    },
    {
      q: "Mi van, ha valaki nem kér többet?",
      a: "Minden sorozatból egy kattintással ki lehet lépni, és ezt a szövegben is jelezzük. A kilépőt nem tesszük vissza a listára.",
    },
    {
      q: "Működik a meglévő rendszerünkkel?",
      a: "A legtöbb esetben igen. Ha valami nem kapcsolható, azt kézzel vagy félig automatán oldjuk meg, hogy ne törjön el a folyamat.",
    },
  ],
  related: ["crm-rendszer", "email-marketing", "urlapok-lead-capture"],
};
