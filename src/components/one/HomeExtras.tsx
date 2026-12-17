import { ArrowRight, MapPin } from "lucide-react";
import Link from "next/link";
import { engine, journey, journeyPage as jp, onePage as o } from "@/content";
import { colorAt } from "@/lib/palette";
import { CompanyIcon } from "../ui/CompanyIcon";
import { COUNTRIES, flag } from "../ui/CountryFlags";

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

/** Countries hired in: two rows of flags moving in opposite directions, and a link to Journey. */
export function WhereHired() {
  const list = engine.countries;
  const half = Math.ceil(list.length / 2);
  const chip = (c: string) => (
    <span key={c} className="chip-flag">
      <span aria-hidden="true">{flag(COUNTRIES[c]?.[0])}</span>
      {c}
    </span>
  );
  return (
    <section aria-labelledby="hired-title" className="col sec">
      <div className="mb-6 flex items-baseline justify-between gap-4">
        <h2 id="hired-title" className="sec-title">
          {o.hired.label}
        </h2>
        <Link href={o.hired.more.href} className="row-link">
          {o.hired.more.label}
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
      <div className="space-y-3">
        <Marquee label={o.hired.label} items={list.slice(0, half).map(chip)} />
        <Marquee label={o.hired.label} items={list.slice(half).map(chip)} reverse />
      </div>
    </section>
  );
}

/** The eleven teams built from scratch, as colourful chips that pop in one by one. */
export function TeamsBuilt() {
  return (
    <section aria-labelledby="teams-built-title" className="col sec">
      <h2 id="teams-built-title" className="sec-title mb-6">
        {jp.teamsTitle}
      </h2>
      <ul className="team-chips">
        {jp.teams.map((t, i) => (
          <li key={t} className="team-chip" style={{ "--c": colorAt(i), "--i": i } as React.CSSProperties}>
            {t}
          </li>
        ))}
      </ul>
    </section>
  );
}

/** The four off-sites as small cards that lift on hover. */
export function Offsites() {
  return (
    <section aria-labelledby="offsites-home-title" className="col sec">
      <h2 id="offsites-home-title" className="sec-title mb-6">
        {jp.offsitesTitle}
      </h2>
      <ul className="offsite-grid">
        {jp.offsites.map((s, i) => (
          <li key={s.place} className="offsite-card">
            <span className="co-icon co-solid" style={{ "--c": colorAt(i + 1) } as React.CSSProperties} aria-hidden="true">
              <MapPin className="co-glyph" strokeWidth={2} />
            </span>
            <span className="row-title mt-3">{s.place}</span>
            <span className="row-sub">
              {s.country.toLowerCase() !== s.place.toLowerCase() ? `${s.country} · ` : ""}
              <span className="tnum">{s.year}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
