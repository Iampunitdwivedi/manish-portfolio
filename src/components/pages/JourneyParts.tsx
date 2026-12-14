"use client";

import { useRef, useState } from "react";
import { journey, journeyPage as jp, work, type JourneyKind } from "@/content";
import { CompanyLogo } from "../ui/CompanyLogo";

const HOME_ORG = "Fireflies.ai";

/** Every company on one calm list, newest first. Fireflies.ai shows the climb as a small ladder. */
export function Experience() {
  const ladder = journey.roles.filter((r) => r.org === HOME_ORG);
  return (
    <ol className="reveal card divide-y divide-hairline overflow-hidden p-0!">
      {work.map((w) => {
        const home = w.org === HOME_ORG;
        return (
          <li key={w.org + w.years} className="flex gap-4 px-5 py-5 md:px-6">
            <CompanyLogo name={w.org} tint={w.color} mark={w.mark} className="h-10 w-10 shrink-0 text-[13px]" />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                <h3 className="text-[16px] font-medium tracking-[-0.01em] text-text">{w.org}</h3>
                <p className="tnum t-small text-muted">{w.years}</p>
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
                <p className="mt-0.5 t-small text-muted">{w.role}</p>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

const KIND_DOT: Record<JourneyKind, string> = {
  role: "#8b7cff",
  win: "var(--ember)",
  tool: "#4d8dff",
  hire: "#22b07d",
  ops: "#d99a2b",
  event: "var(--muted)",
};

/** Changelog by year, with a floating year switcher. "All" opens on the latest three years, so the page stays short;
    the rest is one click away. Off-sites live in their own section, so they're left out here. */
export function Changelog() {
  const entries = jp.entries.filter((e) => e.kind !== "event");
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
      <div className="sticky top-[72px] z-10 flex">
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
                  <li key={e.title}>
                    <p className="flex items-center gap-2 t-label">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: KIND_DOT[e.kind] }} aria-hidden="true" />
                      <span>
                        {jp.kindLabels[e.kind]}
                        {e.org !== HOME_ORG && ` · ${e.org}`}
                      </span>
                    </p>
                    <p className="mt-1.5 text-[16px] font-medium tracking-[-0.01em] text-text">{e.title}</p>
                    <p className="measure mt-1 t-small text-muted">{e.text}</p>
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
