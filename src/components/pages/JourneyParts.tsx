"use client";

import { Briefcase, Plane, Settings2, Trophy, UserPlus, Wrench, type LucideIcon } from "lucide-react";
import { useRef, useState } from "react";
import { journeyPage as jp, type JourneyKind } from "@/content";
import { ToneTile } from "../ui/ToneTile";


const HOME_ORG = "Fireflies.ai";

/** Each kind of changelog entry has one colour and one icon, shown on every entry and in the legend. */
export const KINDS: Record<JourneyKind, { icon: LucideIcon; c: string }> = {
  role: { icon: Briefcase, c: "#8b5cf6" },
  win: { icon: Trophy, c: "#f0642e" },
  tool: { icon: Wrench, c: "#2f6fec" },
  hire: { icon: UserPlus, c: "#16a34a" },
  ops: { icon: Settings2, c: "#e0901a" },
  event: { icon: Plane, c: "#0d9488" },
};
// roles are told under "Where I've worked" and off-sites have their own section, so the changelog keeps the rest
const changelog = jp.entries.filter((e) => e.kind !== "event" && e.kind !== "role");

/** The changelog's key: each kind with its icon and how many entries it has. Sits at the end of the filter row. */
/** The kinds in the changelog as small filter buttons: tap one to show only that kind, tap again to show all. */
function KindFilter({ kind, setKind }: { kind: JourneyKind | null; setKind: (k: JourneyKind | null) => void }) {
  const kinds = (Object.keys(KINDS) as JourneyKind[]).filter((k) => changelog.some((e) => e.kind === k));
  return (
    <div role="group" aria-label={jp.legendLabel} className="flex shrink-0 items-center gap-1 pr-2">
      {kinds.map((k) => {
        const Icon = KINDS[k].icon;
        return (
          <button key={k} type="button" aria-pressed={kind === k} onClick={() => setKind(kind === k ? null : k)} className="kind-btn">
            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
            {jp.kindLabels[k]}
            <span className="tnum">{changelog.filter((e) => e.kind === k).length}</span>
          </button>
        );
      })}
    </div>
  );
}

/** Changelog by year, with a floating year switcher. "All" opens on the latest three years, so the page stays short;
    the rest is one click away. Off-sites live in their own section, so they're left out here. */
export function Changelog() {
  const entries = changelog;
  const years = Array.from(new Set(entries.map((e) => e.year)));
  const [year, setYear] = useState<string | null>(null);
  const [kind, setKind] = useState<JourneyKind | null>(null);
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
        <KindFilter kind={kind} setKind={setKind} />
      </div>

      <ol key={(year ?? "all") + (kind ?? "")} className="rows mt-4">
        {entries
          .filter((e) => shown.includes(e.year) && (!kind || e.kind === kind))
          .map((e) => (
            <li key={e.title} className="row row-top">
              <ToneTile icon={KINDS[e.kind].icon} c={KINDS[e.kind].c} />
              <span className="min-w-0 flex-1">
                <span className="row-title">{e.title}</span>
                <span className="row-sub">
                  {jp.kindLabels[e.kind]}
                  {e.org !== HOME_ORG && ` · ${e.org}`}
                </span>
                <span className="mt-1 block text-[14px] text-muted">{e.text}</span>
              </span>
              <span className="row-meta tnum">{e.year}</span>
            </li>
          ))}
      </ol>
      {shown.length < matching.length && (
        <button type="button" onClick={() => setAll(true)} className="btn-ghost press mt-6 h-11 px-4 text-[15px]">
          {jp.showEarlier}
        </button>
      )}
    </div>
  );
}
