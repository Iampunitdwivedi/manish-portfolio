import { onePage as o, ui } from "@/content";
import github from "@/data/github.json";
import { BrandIcon } from "../ui/BrandIcon";

/** The GitHub row shows my public contribution count, refreshed from GitHub on every build. */
function GithubNote() {
  const g = o.stack.github;
  return (
    <span className="row-sub">
      <a href={g.href} target="_blank" rel="noopener noreferrer" className="gh-count">
        {g.count.replace("{n}", github.count.toLocaleString("en-US"))}
        <span className="sr-only"> {ui.newTab}</span>
      </a>{" "}
      {g.period}
    </span>
  );
}

/** The tools behind the work, in three groups (Build, Ship, Run), each with what I use it for. */
export function StackList() {
  return (
    <div className="grid gap-6 sm:grid-cols-3">
      {o.stack.groups.map((g) => (
        <div key={g.title}>
          <h3 className="tone-label">{g.title}</h3>
          <ul className="rows mt-2">
            {g.items.map((t) => (
              <li key={t.name} className="row">
                <BrandIcon name={t.name} />
                <span className="min-w-0 flex-1">
                  <span className="row-title">{t.name}</span>
                  {t.name === "GitHub" ? <GithubNote /> : <span className="row-sub">{t.note}</span>}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
