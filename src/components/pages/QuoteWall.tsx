"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { praisePage as pp, recommendations } from "@/content";
import { colorAt } from "@/lib/palette";

const initials = (name: string) => {
  const parts = name.split(" ").filter((p) => p.length > 1);
  return (parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
};

/** Every recommendation once, as one full quote with the person, role and year. Six at first, all twelve on request. */
export function QuoteWall() {
  const [all, setAll] = useState(false);
  const items = recommendations.items;
  const shown = all ? items : items.slice(0, 6);

  return (
    <>
      <ul id="quote-list" className="rows rows-2">
        {shown.map((q, i) => (
          <li key={q.name} className="quote-row-item">
            <figure>
              <p className="tone-label mb-2">{pp.quoteThemes[q.theme]}</p>
              <blockquote className="text-[15px] leading-relaxed text-text">“{q.quote}”</blockquote>
              <figcaption className="mt-3 flex items-center gap-3">
                <span className="initials avatar-c" style={{ "--c": colorAt(i) } as React.CSSProperties} aria-hidden="true">
                  {initials(q.name)}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="row-title">{q.name}</span>
                  <span className="row-sub">{q.role}</span>
                </span>
                <span className="row-meta tnum">{q.year}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
      {items.length > 6 && (
        <button type="button" aria-expanded={all} aria-controls="quote-list" onClick={() => setAll((v) => !v)} className="btn-ghost group mt-6 h-11 px-4 text-[15px]">
          {all ? pp.showFewer : pp.showAll.replace("{n}", String(items.length))}
          <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${all ? "rotate-180" : ""}`} strokeWidth={1.5} aria-hidden="true" />
        </button>
      )}
    </>
  );
}
