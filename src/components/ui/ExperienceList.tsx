import { ArrowUpRight, ChevronDown } from "lucide-react";
import { experience as ex, journey, journeyPage as jp, ui, work } from "@/content";
import { CompanyIcon } from "./CompanyIcon";


const site = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "");

/** A small link to the company's site, shown only where the site is known. */
function SiteLink({ url }: { url: string }) {
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className="site-link">
      {site(url)}
      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
      <span className="sr-only">{ui.newTab}</span>
    </a>
  );
}

/** Every company on one even list, newest first. A company with several roles (Fireflies.ai) folds them into a
    dropdown, so its row is the same height as the rest until it is opened. Native details/summary: works without JS. */
export function ExperienceList({ className = "" }: { className?: string }) {
  return (
    <ul className={`card exp-list divide-y divide-hairline overflow-hidden p-0! ${className}`}>
      {work.map((w) => {
        const roles = journey.roles.filter((r) => r.org === w.org);
        const multi = roles.length > 1;
        const head = (
          <>
            <span className="exp-mark">
              <CompanyIcon org={w.org} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="t-card text-text">{w.org}</span>
                {multi && <span className="tone-pill tnum">{ex.rolesCount.replace("{n}", String(roles.length))}</span>}
              </span>
              <span className="exp-role mt-0.5 block t-small text-muted">{w.role}</span>
              <span className="mt-0.5 block t-small text-muted tnum sm:hidden">{w.years}</span>
              {/* on phones the site link sits under the role (never inside a summary) */}
              {!multi && w.url && (
                <span className="mt-1 block md:hidden">
                  <SiteLink url={w.url} />
                </span>
              )}
            </span>
          </>
        );
        const years = (
          <span className="shrink-0 max-sm:hidden">
            <span className="tone-pill tnum">{w.years}</span>
          </span>
        );
        return (
          <li key={w.org + w.years}>
            {multi ? (
              <details className="exp-details group">
                {/* a link can't sit inside a summary, so the site link lives in the opened panel */}
                <summary className="flex min-h-16 cursor-pointer list-none items-center gap-4 px-4 py-3">
                  {head}
                  {years}
                  <span className="exp-chevron flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-hairline text-muted">
                    <ChevronDown className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <span className="sr-only">{ex.toggleLabel}</span>
                </summary>
                <div className="mb-4 ml-16 mr-4">
                  <ol className="ladder" aria-label={jp.rolesLabel}>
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
                  {w.url && (
                    <p className="mt-4">
                      <SiteLink url={w.url} />
                    </p>
                  )}
                </div>
              </details>
            ) : (
              <div className="flex min-h-16 items-center gap-4 px-4 py-3">
                {head}
                {w.url && (
                  <span className="shrink-0 max-md:hidden">
                    <SiteLink url={w.url} />
                  </span>
                )}
                {years}
                <span className="h-8 w-8 shrink-0 max-sm:hidden" aria-hidden="true" />
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
