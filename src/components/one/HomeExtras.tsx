import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { journey, journeyPage as jp, journeyPreview, onePage as o } from "@/content";
import { CompanyIcon } from "../ui/CompanyIcon";

/** A row that scrolls sideways in a loop (two copies make it seamless), pausing under the pointer.
    With reduced motion it is a still, wrapped row and the copy is hidden. */
function Marquee({ items, reverse = false, label }: { items: React.ReactNode[]; reverse?: boolean; label: string }) {
  return (
    <div className={`marquee2 ${reverse ? "is-reverse" : ""}`} role="group" aria-label={label}>
      <ul className="marquee2-track">
        {items.map((it, i) => (
          <li key={`a${i}`}>{it}</li>
        ))}
        {items.map((it, i) => (
          <li key={`b${i}`} aria-hidden="true" className="marquee2-copy">
            {it}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** The ten companies I've hired for and alongside, as icon + name chips on a slow loop. */
export function TeamsAtStrip() {
  return (
    <section aria-labelledby="teams-at-title" className="col sec">
      <h2 id="teams-at-title" className="sec-title mb-6">
        {journey.logoRowTitle}
      </h2>
      <Marquee
        label={journey.logoRowTitle}
        items={journey.companies.map((c) => (
          <span key={c} className="chip-co">
            <CompanyIcon org={c} />
            {c}
          </span>
        ))}
      />
    </section>
  );
}

/** Journey on one screen: countries, teams and off-sites, one line each, linking to their sections there. */
export function Beyond() {
  const b = o.beyond;
  const rows = [
    { n: journeyPreview.reachStat, ...b.countries, sub: journeyPreview.regions.join(" · ") },
    { n: String(jp.teams.length), ...b.teams, sub: `${jp.teams.slice(0, 3).join(", ")} ${b.andMore.replace("{n}", String(jp.teams.length - 3))}` },
    { n: String(jp.offsites.length), ...b.offsites, sub: jp.offsites.map((s) => s.place).join(" · ") },
  ];
  return (
    <section aria-labelledby="beyond-title" className="col sec">
      <div className="sec-head">
        <h2 id="beyond-title" className="sec-title">
          {b.label}
        </h2>
        <Link href={b.more.href} className="row-link">
          {b.more.label}
        </Link>
      </div>
      <ul className="rows">
        {rows.map((r) => (
          <li key={r.href}>
            <Link href={r.href} className="row work-row-link">
              <span className="beyond-n tnum">{r.n}</span>
              <span className="min-w-0 flex-1">
                <span className="row-title">{r.label}</span>
                <span className="row-sub">{r.sub}</span>
              </span>
              <ArrowRight className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
