import { ChevronDown } from "lucide-react";
import { experience as ex, journey, journeyPage as jp, work } from "@/content";
import { CompanyLogo } from "./CompanyLogo";

const tone = (c: string) => ({ "--c": c }) as React.CSSProperties;

/** Every company on one even list, newest first. A company with several roles (Fireflies.ai) folds them into a
    dropdown, so its row is the same height as the rest until it is opened. Native details/summary: works without JS. */
export function ExperienceList({ className = "" }: { className?: string }) {
  return (
    <ul className={`card divide-y divide-hairline overflow-hidden p-0! ${className}`}>
      {work.map((w) => {
        const roles = journey.roles.filter((r) => r.org === w.org);
        const head = (
          <>
            <CompanyLogo name={w.org} tint={w.color} mark={w.mark} icon={w.icon} className="h-10 w-10 shrink-0 text-[13px]" />
            <span className="min-w-0 flex-1">
              <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="text-[16px] font-semibold tracking-[-0.015em] text-text">{w.org}</span>
                {roles.length > 1 && <span className="tone-pill tnum">{ex.rolesCount.replace("{n}", String(roles.length))}</span>}
              </span>
              <span className="mt-0.5 block t-small text-muted">{w.role}</span>
              <span className="mt-0.5 block t-small text-muted tnum sm:hidden">{w.years}</span>
            </span>
            <span className="shrink-0 max-sm:hidden">
              <span className="tone-pill tnum">{w.years}</span>
            </span>
          </>
        );
        return (
          <li key={w.org + w.years} className="company-row" style={tone(w.color)}>
            {roles.length > 1 ? (
              <details className="exp-details group">
                <summary className="flex min-h-[72px] cursor-pointer list-none items-center gap-4 px-5 py-4 md:px-6">
                  {head}
                  <span className="exp-chevron flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-hairline text-muted">
                    <ChevronDown className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <span className="sr-only">{ex.toggleLabel}</span>
                </summary>
                <ol className="ladder mb-5 ml-[60px] mr-5 sm:ml-[76px] md:ml-[80px]" aria-label={jp.rolesLabel}>
                  {roles.map((r) => (
                    <li key={r.title + r.years} className={r.current ? "is-now" : ""}>
                      <p className="flex items-center gap-2 t-label tnum">
                        {r.current ? r.years.replace(/\s*–\s*now$/i, "") : r.years}
                        {r.current && <span className="now-pill">{jp.nowLabel}</span>}
                      </p>
                      <p className="mt-0.5 text-[15px] text-text">{r.title}</p>
                    </li>
                  ))}
                </ol>
              </details>
            ) : (
              <div className="flex min-h-[72px] items-center gap-4 px-5 py-4 md:px-6">
                {head}
                <span className="h-8 w-8 shrink-0 max-sm:hidden" aria-hidden="true" />
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
