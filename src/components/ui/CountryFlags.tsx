import { Earth, Globe2, Landmark, Sun, type LucideIcon } from "lucide-react";
import { engine, journeyPage as jp } from "@/content";

/** ISO code and region for each country in engine.countries. A country not listed here falls under the last region. */
export const COUNTRIES: Record<string, [code: string, region: string]> = {
  India: ["IN", "apac"], Philippines: ["PH", "apac"], Pakistan: ["PK", "apac"], Indonesia: ["ID", "apac"], Singapore: ["SG", "apac"],
  Vietnam: ["VN", "apac"], Bangladesh: ["BD", "apac"], Malaysia: ["MY", "apac"], Taiwan: ["TW", "apac"], Australia: ["AU", "apac"],
  Brazil: ["BR", "americas"], "United States": ["US", "americas"], Canada: ["CA", "americas"], Argentina: ["AR", "americas"], Uruguay: ["UY", "americas"],
  Portugal: ["PT", "europe"], France: ["FR", "europe"], Estonia: ["EE", "europe"], Finland: ["FI", "europe"], Germany: ["DE", "europe"],
  Hungary: ["HU", "europe"], Spain: ["ES", "europe"],
  Mauritius: ["MU", "mea"], Thailand: ["TH", "apac"],
  Nigeria: ["NG", "mea"], "South Africa": ["ZA", "mea"], Egypt: ["EG", "mea"], Turkey: ["TR", "mea"],
};
/** One icon and colour per region, in display order. */
const REGIONS: { key: string; icon: LucideIcon; c: string }[] = [
  { key: "apac", icon: Sun, c: "#f0642e" },
  { key: "americas", icon: Earth, c: "#2f6fec" },
  { key: "europe", icon: Landmark, c: "#8b5cf6" },
  { key: "mea", icon: Globe2, c: "#e0901a" },
];
export const flag = (code?: string) => (code ? String.fromCodePoint(...[...code].map((ch) => 0x1f1a5 + ch.charCodeAt(0))) : "🌐");

/** The countries hired in, as flag pills in four region groups, each with its own colour and a count. Static and calm. */
export function CountryFlags() {
  const groups = REGIONS.map((r) => ({
    ...r,
    list: engine.countries.filter((c) => (COUNTRIES[c]?.[1] ?? "mea") === r.key),
  })).filter((g) => g.list.length);
  return (
    <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
      {groups.map((g) => (
        <section key={g.key} aria-label={jp.regionLabels[g.key]} className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="tone-icon h-9 w-9" aria-hidden="true">
              <g.icon className="h-4 w-4" strokeWidth={1.75} />
            </span>
            <h3 className="row-title flex-1">{jp.regionLabels[g.key]}</h3>
            <span className="row-meta tnum">{g.list.length}</span>
          </div>
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {g.list.map((c) => (
              <li key={c} className="flag-pill">
                <span className="flag-emoji" aria-hidden="true">
                  {flag(COUNTRIES[c]?.[0])}
                </span>
                {c}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

/** A country's flag on the same 36px white tile as the company and tool marks. */
export function FlagTile({ country }: { country: string }) {
  return (
    <span className="brand-tile flag-tile" aria-hidden="true">
      {flag(COUNTRIES[country]?.[0])}
    </span>
  );
}
