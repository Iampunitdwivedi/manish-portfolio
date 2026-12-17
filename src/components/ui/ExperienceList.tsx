import { ArrowUpRight, ChevronDown } from "lucide-react";
import { experience as ex, journey, ui, work } from "@/content";
import { CompanyIcon } from "./CompanyIcon";

const site = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "");

/** The roles held at a company, matched from journey.roles (the stealth start-up is "Own venture"; the
    2016–2018 role spans Astra HR Services and Anzy Careers and is told once, under Anzy Careers). */
const rolesFor = (org: string) =>
  journey.roles.filter((r) => r.org === org || (org === "EdTech (stealth)" && r.org === "Own venture") || (org === "Anzy Careers" && r.org.includes("Anzy")));

/** Every company as a simple row, newest first. Rows with role detail open to show each role, its years and
    what I did there. Native details/summary: works without JavaScript. */
export function ExperienceList() {
  return (
    <ul className="rows">
      {work.map((w) => {
        const roles = rolesFor(w.org);
        const head = (
          <>
            <CompanyIcon org={w.org} />
            <span className="min-w-0 flex-1">
              <span className="row-title">{w.org}</span>
              <span className="row-sub">{w.role}</span>
            </span>
            <span className="row-meta tnum">{w.years}</span>
          </>
        );
        return (
          <li key={w.org + w.years}>
            {roles.length > 1 ? (
              <details className="row-details">
                <summary className="row">
                  {head}
                  <ChevronDown className="row-chevron h-4 w-4" aria-hidden="true" />
                  <span className="sr-only">{ex.toggleLabel}</span>
                </summary>
                <div className="row-panel">
                  <ol className="space-y-4">
                    {roles.map((r) => (
                      <li key={r.title + r.years}>
                        <p className="row-title">{r.title}</p>
                        <p className="row-sub tnum">{r.years.replace(/now$/i, "Now")}</p>
                        <p className="mt-1 text-[14px] text-muted">{r.text}</p>
                      </li>
                    ))}
                  </ol>
                  {w.url && (
                    <a href={w.url} target="_blank" rel="noopener noreferrer" className="row-link mt-4">
                      {site(w.url)}
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      <span className="sr-only">{ui.newTab}</span>
                    </a>
                  )}
                </div>
              </details>
            ) : (
              <div className="row row-top">
                <CompanyIcon org={w.org} />
                <span className="min-w-0 flex-1">
                  <span className="row-title">{w.org}</span>
                  <span className="row-sub">{roles[0]?.title ?? w.role}</span>
                  {roles[0] && <span className="mt-1 block text-[14px] text-muted">{roles[0].text}</span>}
                  {w.url && (
                    <a href={w.url} target="_blank" rel="noopener noreferrer" className="row-link">
                      {site(w.url)}
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      <span className="sr-only">{ui.newTab}</span>
                    </a>
                  )}
                </span>
                <span className="row-meta tnum">{w.years}</span>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
