"use client";

import { kindWords } from "@/content";
import { colorAt } from "@/lib/palette";
import { followPointer } from "./glow";

const initials = (name: string) =>
  name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("");

/** Three recommendations as cards: the first leads in larger type, the other two share a row. The words are the loudest
    thing, then the name, then the role. A card lights up under the cursor, like the numbers and the chart. */
export function KindWords() {
  return (
    <ul className="kind">
      {kindWords.items.slice(0, 3).map((q, i) => {
        const cut = q.role.lastIndexOf(", ") + 1;
        return (
          <li key={q.name} className="kind-card lit-card" onPointerEnter={followPointer} onPointerMove={followPointer}>
            <figure>
              <blockquote>
                <span className="kind-mark">“</span>
                {q.text.replaceAll("'", "’")}
                <span className="kind-mark">”</span>
              </blockquote>
              <figcaption>
                <span className="initials avatar-c" style={{ "--c": colorAt(i + 1) } as React.CSSProperties} aria-hidden="true">
                  {initials(q.name)}
                </span>
                <span className="min-w-0">
                  <span className="kind-name">{q.name}</span>
                  <span className="kind-role">
                    <span>{q.role.slice(0, cut)}</span> <span>{q.role.slice(cut).trim()}</span>
                  </span>
                </span>
              </figcaption>
            </figure>
          </li>
        );
      })}
    </ul>
  );
}
