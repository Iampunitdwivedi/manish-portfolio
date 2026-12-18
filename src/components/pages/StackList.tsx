import { onePage as o } from "@/content";
import { BrandIcon } from "../ui/BrandIcon";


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
                  <span className="row-sub">{t.note}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
