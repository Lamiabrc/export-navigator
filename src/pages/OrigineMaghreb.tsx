import * as React from "react";
import { Link } from "react-router-dom";
import logo from "@/assets/mpl-logo.webp";

/*
 * Outil gratuit : quelles règles d'origine préférentielle avec le Maroc, la Tunisie, l'Algérie ?
 * Contenu statique, vérifié le 8 décembre 2026 sur les sources officielles listées en bas de page.
 * À revoir dès qu'un pays ratifie la convention PEM révisée.
 */

const NAVY = "#08285a";
const RED = "#e2141e";
const CHECKED_ON = "8 décembre 2026";

type Country = "maroc" | "tunisie" | "algerie";
type Direction = "export" | "import";

const COUNTRIES: { id: Country; label: string; flag: string }[] = [
  { id: "maroc", label: "Maroc", flag: "🇲🇦" },
  { id: "tunisie", label: "Tunisie", flag: "🇹🇳" },
  { id: "algerie", label: "Algérie", flag: "🇩🇿" },
];

type Result = {
  regime: string;
  explication: string;
  preuves: string[];
  attention: string[];
};

const REVISED_PROOFS = [
  "Certificat de circulation des marchandises EUR.1, visé par la douane",
  "Déclaration d'origine, établie par l'exportateur sur un document commercial (au-delà d'un certain montant, le statut d'exportateur agréé est nécessaire)",
];

const OLD_PROOFS = [
  "Certificat EUR.1 ou déclaration d'origine",
  "Certificat EUR-MED ou déclaration d'origine EUR-MED, quand l'origine repose sur un cumul avec d'autres pays de la zone",
];

function getResult(country: Country, direction: Direction): Result {
  const le = country === "tunisie" ? "la Tunisie" : "le Maroc";
  if (country === "algerie") {
    return {
      regime: "Anciennes règles de la convention PEM",
      explication: `Entre l'UE et l'Algérie, ce sont les anciennes règles d'origine de la convention pan-euro-méditerranéenne qui s'appliquent, dans les deux sens.`,
      preuves: OLD_PROOFS,
      attention: [
        "Ne pas appliquer à l'Algérie les règles « révisées » utilisées avec d'autres pays de la zone : la règle de votre produit peut être différente.",
        "En cas de cumul avec des matières d'autres pays, vérifier la matrice de cumul de la douane : depuis le 1er janvier 2026, le cumul diagonal fonctionne selon une géométrie variable.",
      ],
    };
  }
  if (direction === "export") {
    return {
      regime: "Convention PEM révisée",
      explication: `Quand l'UE exporte vers ${le}, ce sont les règles de la convention PEM révisée qui s'appliquent.`,
      preuves: REVISED_PROOFS,
      attention: [
        `Dans l'autre sens (importations depuis ${le}), les règles ne sont pas les mêmes : ce sont des règles transitoires.`,
        "Vérifier la règle propre à votre produit (selon son code douanier) dans la convention révisée, et non dans l'ancien protocole.",
      ],
    };
  }
  return {
    regime: "Règles transitoires de l'accord bilatéral",
    explication: `En attendant de ratifier la convention PEM révisée, ${le} exporte vers l'UE selon les règles transitoires prévues par son accord bilatéral avec l'UE.`,
    preuves: ["Certificat EUR.1", "Déclaration d'origine de l'exportateur"],
    attention: [
      "Dans l'autre sens (exportations depuis l'UE), c'est la convention PEM révisée qui s'applique : ne pas mélanger les deux.",
      "Demander à votre fournisseur sur quelle base la preuve d'origine a été établie, et la conserver avec le dossier d'importation.",
    ],
  };
}

const CHECKLIST = [
  "Le pays et le sens du flux (export depuis l'UE ou import dans l'UE)",
  "Les règles d'origine applicables à ce pays et à ce sens",
  "Le code douanier exact du produit, puis la règle d'origine qui lui correspond",
  "Le calcul ou la vérification : matières non originaires, transformation suffisante, valeur",
  "La bonne preuve d'origine, établie avant l'expédition, et son archivage",
];

const SOURCES = [
  {
    label: "Commission européenne – Convention paneuro-méditerranéenne (PEM)",
    href: "https://trade.ec.europa.eu/access-to-markets/fr/content/convention-pan-euro-mediterraneenne-pem",
  },
  {
    label: "Commission européenne – Règles d'origine de la convention PEM",
    href: "https://trade.ec.europa.eu/access-to-markets/fr/content/regles-dorigine-de-la-convention-paneuro-mediterraneenne",
  },
  {
    label: "Douane française – Zone pan-euro-méditerranéenne et cumul diagonal de l'origine",
    href: "https://www.douane.gouv.fr/fiche/zone-pan-euro-mediterraneenne-et-cumul-diagonal-de-lorigine",
  },
];

export default function OrigineMaghreb() {
  const [country, setCountry] = React.useState<Country | null>(null);
  const [direction, setDirection] = React.useState<Direction | null>(null);
  const result = country && (direction || country === "algerie") ? getResult(country, direction || "export") : null;

  React.useEffect(() => {
    document.title = "Règles d'origine Maroc, Tunisie, Algérie : l'outil gratuit | MPL Export Conseil";
  }, []);

  React.useEffect(() => {
    if (result && typeof window !== "undefined" && (window as any).gtag) {
      (window as any).gtag("event", "outil_origine_maghreb", { pays: country, sens: direction || "deux_sens" });
    }
  }, [country, direction]); // eslint-disable-line react-hooks/exhaustive-deps

  const chip = (active: boolean) =>
    `rounded-2xl border-2 px-5 py-4 text-left font-bold transition ${
      active ? "border-[#e2141e] bg-[#e2141e] text-white" : "border-slate-200 bg-white text-[#08285a] hover:border-[#08285a]"
    }`;

  return (
    <div className="min-h-screen bg-slate-50 text-[#08285a]">
      <div className="h-2 w-full" style={{ background: RED }} />
      <header className="mx-auto flex max-w-4xl items-center justify-between px-5 py-5">
        <Link to="/" className="flex items-center gap-3">
          <span className="rounded-xl bg-white p-1.5 shadow"><img src={logo} alt="MPL Export Conseil" className="h-10 w-10 object-contain" /></span>
          <span className="hidden text-sm font-semibold sm:inline">MPL Export Conseil</span>
        </Link>
        <span className="rounded-full bg-[#08285a] px-3 py-1 text-xs font-bold text-white">Outil gratuit</span>
      </header>

      <main className="mx-auto max-w-4xl px-5 pb-16">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#e2141e]">Import-export · Maghreb</p>
        <h1 className="mt-3 text-3xl font-extrabold leading-tight sm:text-5xl">
          Maroc, Tunisie, Algérie : quelles règles d'origine pour votre envoi ?
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-slate-600">
          Depuis le 1er janvier 2026, les règles d'origine préférentielle ne sont plus les mêmes selon le pays, ni selon le sens du flux.
          Deux clics pour savoir lesquelles s'appliquent et quelle preuve d'origine préparer.
        </p>

        <section className="mt-10">
          <h2 className="text-lg font-extrabold">1. Le pays</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {COUNTRIES.map((c) => (
              <button key={c.id} type="button" className={chip(country === c.id)} onClick={() => setCountry(c.id)}>
                <span className="mr-2 text-2xl">{c.flag}</span>
                {c.label}
              </button>
            ))}
          </div>
        </section>

        {country && country !== "algerie" && (
          <section className="mt-8">
            <h2 className="text-lg font-extrabold">2. Le sens du flux</h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <button type="button" className={chip(direction === "export")} onClick={() => setDirection("export")}>
                📦 J'exporte depuis l'UE
              </button>
              <button type="button" className={chip(direction === "import")} onClick={() => setDirection("import")}>
                🚢 J'importe dans l'UE
              </button>
            </div>
          </section>
        )}

        {result && (
          <section className="mt-10 rounded-3xl bg-white p-6 shadow-xl sm:p-8" aria-live="polite">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">Règles applicables</p>
            <p className="mt-2 text-2xl font-extrabold text-[#e2141e] sm:text-3xl">{result.regime}</p>
            <p className="mt-3 text-slate-700">{result.explication}</p>

            <h3 className="mt-6 font-extrabold">Preuves d'origine possibles</h3>
            <ul className="mt-2 space-y-2">
              {result.preuves.map((p) => (
                <li key={p} className="flex gap-2 text-slate-700"><span>✅</span><span>{p}</span></li>
              ))}
            </ul>

            <h3 className="mt-6 font-extrabold">Points d'attention</h3>
            <ul className="mt-2 space-y-2">
              {result.attention.map((p) => (
                <li key={p} className="flex gap-2 text-slate-700"><span>⚠️</span><span>{p}</span></li>
              ))}
            </ul>
          </section>
        )}

        <section className="mt-10 rounded-3xl p-6 text-white sm:p-8" style={{ background: NAVY }}>
          <h2 className="text-xl font-extrabold">Avant chaque envoi : 5 vérifications</h2>
          <ol className="mt-4 space-y-3">
            {CHECKLIST.map((c, i) => (
              <li key={c} className="flex gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-sm font-extrabold text-[#08285a]">{i + 1}</span>
                <span className="text-blue-100">{c}</span>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-sm text-blue-200">
            Une mauvaise règle ou une mauvaise preuve, et le client paie les droits pleins, parfois des mois plus tard lors d'un contrôle.
          </p>
        </section>

        <section className="mt-10 grid gap-4 sm:grid-cols-2">
          <Link to="/contact?offer=atelier&src=outil-origine-maghreb" className="rounded-2xl bg-[#e2141e] px-6 py-5 text-center font-extrabold text-white shadow hover:opacity-90">
            Être accompagné sur un dossier Maghreb
          </Link>
          <Link to="/webinaire?src=outil-origine-maghreb" className="rounded-2xl border-2 border-[#08285a] bg-white px-6 py-5 text-center font-extrabold hover:bg-slate-100">
            Webinaire gratuit « Export & IA »
          </Link>
        </section>

        <section className="mt-10 text-sm text-slate-600">
          <h2 className="font-extrabold text-[#08285a]">Sources officielles</h2>
          <ul className="mt-2 space-y-1">
            {SOURCES.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="underline hover:text-[#e2141e]">{s.label}</a>
              </li>
            ))}
          </ul>
          <p className="mt-4">
            Informations vérifiées le {CHECKED_ON}. Cet outil donne une orientation générale : il ne remplace ni l'analyse de votre produit ni
            l'avis de la douane, et la situation évoluera dès qu'un pays ratifiera la convention PEM révisée.
          </p>
        </section>
      </main>
    </div>
  );
}
