import { engine } from "@/content";

/** ISO codes for the flag of each country in engine.countries. A country without a code shows a globe. */
const CODES: Record<string, string> = {
  India: "IN", Brazil: "BR", Philippines: "PH", Nigeria: "NG", Pakistan: "PK", "United States": "US", Indonesia: "ID",
  Portugal: "PT", Singapore: "SG", Canada: "CA", France: "FR", Turkey: "TR", Vietnam: "VN", "South Africa": "ZA",
  Bangladesh: "BD", Argentina: "AR", Australia: "AU", Egypt: "EG", Estonia: "EE", Finland: "FI", Germany: "DE",
  Hungary: "HU", Malaysia: "MY", Taiwan: "TW", Uruguay: "UY", Spain: "ES",
};
const flag = (name: string) => {
  const code = CODES[name];
  return code ? String.fromCodePoint(...[...code].map((ch) => 0x1f1a5 + ch.charCodeAt(0))) : "🌐";
};

/** The countries hired in as flag pills on two slow rows drifting in opposite directions. They pause under the
    pointer or focus, and with reduced motion they sit still as one wrapped list. Pure CSS, no JS. */
export function CountryFlags() {
  const all = engine.countries;
  const half = Math.ceil(all.length / 2);
  const rows = [all.slice(0, half), all.slice(half)];
  const pill = (c: string, copy: boolean) => (
    <li key={(copy ? "b-" : "a-") + c} className={`flag-pill ${copy ? "marquee-copy" : ""}`} aria-hidden={copy || undefined}>
      <span className="flag-emoji" aria-hidden="true">
        {flag(c)}
      </span>
      {c}
    </li>
  );
  return (
    <div className="flag-rows">
      {rows.map((row, i) => (
        <div key={i} className={`marquee flag-marquee ${i ? "flag-reverse" : ""}`}>
          <ul className="marquee-track">
            {row.map((c) => pill(c, false))}
            {/* a second copy makes the loop seamless; hidden from assistive tech */}
            {row.map((c) => pill(c, true))}
          </ul>
        </div>
      ))}
    </div>
  );
}
