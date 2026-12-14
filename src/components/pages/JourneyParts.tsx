"use client";

import { ArrowDown, Briefcase, Building2, Flag, Globe2, Plane, Settings2, Trophy, UserPlus, Users, Wrench, type LucideIcon } from "lucide-react";
import { useRef, useState } from "react";
import { journey, journeyPage as jp, journeyPreview, work, type JourneyKind } from "@/content";
import { CompanyLogo } from "../ui/CompanyLogo";
import { ToneTile } from "../ui/ToneTile";

const tone = (c: string) => ({ "--c": c }) as React.CSSProperties;

const HOME_ORG = "Fireflies.ai";

/** Every company on one calm list, newest first. Fireflies.ai shows the climb as a small ladder. */
export function Experience() {
  const ladder = journey.roles.filter((r) => r.org === HOME_ORG);
  return (
    <ol className="reveal card divide-y divide-hairline overflow-hidden p-0!">
      {work.map((w) => {
        const home = w.org === HOME_ORG;
        return (
          <li key={w.org + w.years} className="company-row flex gap-4 px-5 py-5 md:px-6" style={tone(w.color)}>
            <CompanyLogo name={w.org} tint={w.color} mark={w.mark} className="h-10 w-10 shrink-0 text-[13px]" />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                <h3 className="text-[17px] font-semibold tracking-[-0.015em] text-text">{w.org}</h3>
                <span className="tone-pill tnum">{w.years}</span>
              </div>
              {home ? (
                <ol className="ladder mt-4" aria-label={jp.rolesLabel}>
                  {ladder.map((r) => (
                    <li key={r.title + r.years} className={r.current ? "is-now" : ""}>
                      <p className="flex items-center gap-2 t-label tnum">
                        {/* the current role shows its start year and a Now tag, not "2025 – now Now" */}
                        {r.current ? r.years.replace(/\s*–\s*now$/i, "") : r.years}
                        {r.current && <span className="now-pill">{jp.nowLabel}</span>}
                      </p>
                      <p className="mt-0.5 text-[15px] text-text">{r.title}</p>
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="mt-0.5 text-[15px] text-muted">{w.role}</p>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/** Each kind of changelog entry has one colour and one icon, shown on every entry and in the legend. */
export const KINDS: Record<JourneyKind, { icon: LucideIcon; c: string }> = {
  role: { icon: Briefcase, c: "#8b5cf6" },
  win: { icon: Trophy, c: "#f0642e" },
  tool: { icon: Wrench, c: "#2f6fec" },
  hire: { icon: UserPlus, c: "#16a34a" },
  ops: { icon: Settings2, c: "#e0901a" },
  event: { icon: Plane, c: "#0d9488" },
};
const changelog = jp.entries.filter((e) => e.kind !== "event");

/** At a glance: five counts taken from the content, each a link down to its section. */
export function JourneyStats() {
  const stats: { href: string; icon: LucideIcon; c: string; n: string | number; label: string }[] = [
    { href: "#companies", icon: Building2, c: "#8b5cf6", n: work.length, label: jp.statCompanies },
    { href: "#changelog", icon: Flag, c: "#f0642e", n: changelog.length, label: jp.statMilestones },
    { href: "#offsites", icon: Plane, c: "#0d9488", n: jp.offsites.length, label: jp.statOffsites },
    { href: "#teams", icon: Users, c: "#2f6fec", n: jp.teams.length, label: jp.statTeams },
    { href: "#countries", icon: Globe2, c: "#16a34a", n: journeyPreview.reachStat, label: jp.statCountries },
  ];
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
      {stats.map((s, i) => (
        <li key={s.href} className={`reveal ${i === stats.length - 1 ? "max-sm:col-span-2" : ""}`} style={{ "--i": i } as React.CSSProperties}>
          <a href={s.href} className="card lift press tone-top group flex h-full flex-col items-start gap-3 p-4!" style={tone(s.c)}>
            <span className="flex w-full items-center justify-between gap-3">
              <ToneTile icon={s.icon} c={s.c} size="lg" />
              <ArrowDown className="h-4 w-4 shrink-0 text-muted transition-transform duration-200 group-hover:translate-y-0.5" strokeWidth={1.5} aria-hidden="true" />
            </span>
            <span>
              <span className="block text-[26px] font-semibold leading-none tracking-[-0.03em] text-text tnum">{s.n}</span>
              <span className="mt-1 block t-small leading-snug text-muted">{s.label}</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

/** The changelog's colour key: each kind with its icon and how many entries it has. */
function KindLegend() {
  const kinds = (Object.keys(KINDS) as JourneyKind[]).filter((k) => k !== "event");
  return (
    <ul aria-label={jp.legendLabel} className="flex flex-wrap gap-2">
      {kinds.map((k) => (
        <li key={k} className="tone-pill gap-1.5 pl-1!" style={tone(KINDS[k].c)}>
          <ToneTile icon={KINDS[k].icon} c={KINDS[k].c} size="xs" />
          {jp.kindLabels[k]}
          <span className="tnum opacity-70">{changelog.filter((e) => e.kind === k).length}</span>
        </li>
      ))}
    </ul>
  );
}

/** Changelog by year, with a floating year switcher. "All" opens on the latest three years, so the page stays short;
    the rest is one click away. Off-sites live in their own section, so they're left out here. */
export function Changelog() {
  const entries = changelog;
  const years = Array.from(new Set(entries.map((e) => e.year)));
  const [year, setYear] = useState<string | null>(null);
  const [all, setAll] = useState(false);
  const matching = years.filter((y) => !year || y === year);
  const shown = year || all ? matching : matching.slice(0, 3);
  const root = useRef<HTMLDivElement>(null);

  const pick = (y: string | null) => {
    setYear(y);
    // if the reader has scrolled past the top of the list, bring the result into view
    const r = root.current;
    if (r && r.getBoundingClientRect().top < 0) r.scrollIntoView({ block: "start" });
  };

  return (
    <div ref={root} className="scroll-mt-20">
      <KindLegend />
      <div className="sticky top-[72px] z-10 mt-4 flex">
        <div role="group" aria-label={jp.filterLabel} className="segmented scroll-fade max-w-full overflow-x-auto [scrollbar-width:none]">
          {[null, ...years].map((y) => (
            <button key={y ?? "all"} type="button" aria-pressed={year === y} onClick={() => pick(y)} className="press tnum">
              {y ?? jp.allYears}
            </button>
          ))}
        </div>
      </div>

      <div key={year ?? "all"} className="page-fade mt-8">
        {shown.map((y, gi) => (
          <section key={y} aria-labelledby={`year-${y}`} className={`grid gap-4 md:grid-cols-12 md:gap-6 ${gi ? "mt-10 border-t border-hairline pt-10" : ""}`}>
            <h3 id={`year-${y}`} className="tnum text-[20px] font-semibold tracking-[-0.02em] text-text md:sticky md:top-[148px] md:col-span-2 md:self-start">
              {y}
            </h3>
            <ol className="space-y-7 md:col-span-10">
              {entries
                .filter((e) => e.year === y)
                .map((e) => (
                  <li key={e.title} className="flex gap-3" style={tone(KINDS[e.kind].c)}>
                    <ToneTile icon={KINDS[e.kind].icon} c={KINDS[e.kind].c} size="sm" />
                    <div className="min-w-0">
                      <p className="flex flex-wrap items-center gap-x-2">
                        <span className="tone-label">{jp.kindLabels[e.kind]}</span>
                        {e.org !== HOME_ORG && <span className="t-label">{e.org}</span>}
                      </p>
                      <p className="mt-1 text-[16px] font-semibold tracking-[-0.015em] text-text">{e.title}</p>
                      <p className="measure mt-1 t-small text-muted">{e.text}</p>
                    </div>
                  </li>
                ))}
            </ol>
          </section>
        ))}
        {shown.length < matching.length && (
          <button type="button" onClick={() => setAll(true)} className="btn-ghost press mt-10 h-11 px-5 text-[15px]">
            {jp.showEarlier}
          </button>
        )}
      </div>
    </div>
  );
}
