"use client";

import { ArrowDown, Briefcase, Building2, Flag, Globe2, Plane, Settings2, Trophy, UserPlus, Users, Wrench, type LucideIcon } from "lucide-react";
import { useRef, useState } from "react";
import { journeyPage as jp, journeyPreview, work, type JourneyKind } from "@/content";
import { ExperienceList } from "../ui/ExperienceList";
import { ToneTile } from "../ui/ToneTile";


const HOME_ORG = "Fireflies.ai";

/** Every company on one even list, newest first. Fireflies.ai folds its roles into a dropdown. */
export function Experience() {
  return <ExperienceList className="reveal" />;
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
    <ul className="scroll-fade -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
      {stats.map((s) => (
        <li key={s.href} className="shrink-0">
          <a href={s.href} className="filter-chip press group">
            <s.icon className="h-4 w-4" aria-hidden="true" />
            <span className="n">{s.n}</span>
            {s.label}
            <ArrowDown className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-y-0.5" aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}

/** The changelog's key: each kind with its icon and how many entries it has. Sits at the end of the filter row. */
function KindLegend() {
  const kinds = (Object.keys(KINDS) as JourneyKind[]).filter((k) => k !== "event");
  return (
    <ul aria-label={jp.legendLabel} className="flex shrink-0 items-center gap-3 pr-2">
      {kinds.map((k) => {
        const Icon = KINDS[k].icon;
        return (
          <li key={k} className="inline-flex items-center gap-1 whitespace-nowrap text-[13px] text-muted">
            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
            {jp.kindLabels[k]}
            <span className="tnum">{changelog.filter((e) => e.kind === k).length}</span>
          </li>
        );
      })}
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
      {/* one compact row: the year switcher, then the key. Sticky on a solid background. */}
      <div className="filter-row">
        <div role="group" aria-label={jp.filterLabel} className="segmented">
          {[null, ...years].map((y) => (
            <button key={y ?? "all"} type="button" aria-pressed={year === y} onClick={() => pick(y)} className="press tnum">
              {y ?? jp.allYears}
            </button>
          ))}
        </div>
        <span className="filter-sep" aria-hidden="true" />
        <KindLegend />
      </div>

      <div key={year ?? "all"} className="mt-6">
        {shown.map((y, gi) => (
          <section key={y} aria-labelledby={`year-${y}`} className={`grid gap-4 sm:grid-cols-[72px_1fr] ${gi ? "mt-8 border-t border-hairline pt-8" : ""}`}>
            <h3 id={`year-${y}`} className="year-head tnum">
              {y}
            </h3>
            <ol className="space-y-6">
              {entries
                .filter((e) => e.year === y)
                .map((e) => (
                  <li key={e.title} className="flex gap-3">
                    <ToneTile icon={KINDS[e.kind].icon} c={KINDS[e.kind].c} size="sm" />
                    <div className="min-w-0">
                      <p className="flex flex-wrap items-center gap-x-2">
                        <span className="tone-label">{jp.kindLabels[e.kind]}</span>
                        {e.org !== HOME_ORG && <span className="t-label">{e.org}</span>}
                      </p>
                      <p className="mt-1 t-card text-text">{e.title}</p>
                      <p className="measure mt-1 t-small text-muted">{e.text}</p>
                    </div>
                  </li>
                ))}
            </ol>
          </section>
        ))}
        {shown.length < matching.length && (
          <button type="button" onClick={() => setAll(true)} className="btn-ghost press mt-8 h-11 px-4 text-[15px]">
            {jp.showEarlier}
          </button>
        )}
      </div>
    </div>
  );
}
