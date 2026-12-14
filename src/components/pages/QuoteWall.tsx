"use client";

import { ChevronDown, Quote } from "lucide-react";
import { useState } from "react";
import { praisePage as pp, recommendations } from "@/content";
import { IconTile, THEMES } from "./PraiseParts";
const initials = (name: string) => {
  const parts = name.split(" ").filter((p) => p.length > 1);
  return (parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
};

/** The quality a recommendation is about, as a small tag in its colour. */
function ThemeTag({ theme }: { theme: string }) {
  const t = THEMES[theme];
  return (
    <span className="flex items-center gap-2">
      <IconTile name={t.icon} color={t.c} size="sm" />
      <span className="tone-label">{pp.quoteThemes[theme]}</span>
    </span>
  );
}

function Person({ name, role, year, c, big = false }: { name: string; role: string; year: string; c: string; big?: boolean }) {
  return (
    <figcaption className="flex items-center gap-3">
      <span
        className={`app-tile shrink-0 rounded-full! font-semibold ${big ? "h-11 w-11 text-[15px]" : "h-9 w-9 text-[13px]"}`}
        style={{ "--c": c } as React.CSSProperties}
        aria-hidden="true"
      >
        {initials(name)}
      </span>
      <span className="min-w-0 flex-1">
        {/* year sits beside the name, so it never wraps onto a line of its own */}
        <span className="flex items-baseline justify-between gap-3">
          <span className="t-small font-medium text-text">{name}</span>
          <span className="shrink-0 font-mono text-[12px] text-muted tnum">{year}</span>
        </span>
        <span className="block text-[13px] leading-snug text-muted">{role}</span>
      </span>
    </figcaption>
  );
}

/** One spotlight quote, then a tidy grid of the rest: six at first, all twelve on request. */
export function QuoteWall() {
  const [all, setAll] = useState(false);
  const [lead, ...rest] = recommendations.items;
  const shown = all ? rest : rest.slice(0, 6);

  return (
    <>
      <figure className="reveal card quote-spot tone-top group mt-6 p-6! md:p-10!" style={{ "--c": THEMES[lead.theme].c } as React.CSSProperties}>
        <div className="flex items-center justify-between gap-3">
          <ThemeTag theme={lead.theme} />
          <Quote className="quote-mark h-7 w-7 text-ember" strokeWidth={1.5} aria-hidden="true" />
        </div>
        <blockquote className="mt-4 max-w-[30ch] text-[24px] font-semibold leading-[1.25] tracking-[-0.02em] text-text md:text-[32px]">{lead.short}</blockquote>
        <p className="measure mt-4 t-small text-muted">“{lead.quote}”</p>
        <div className="mt-6">
          <Person name={lead.name} role={lead.role} year={lead.year} c={THEMES[lead.theme].c} big />
        </div>
      </figure>

      <ul id="quote-list" className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((q) => (
          <li key={q.name} className="card tone-top group flex h-full min-w-0 flex-col p-5!" style={{ "--c": THEMES[q.theme].c } as React.CSSProperties}>
            <figure className="flex h-full flex-col">
              {/* scan line: the theme tag, then the key sentence in bold, then the full quote */}
              <ThemeTag theme={q.theme} />
              <p className="mt-4 text-[16px] font-semibold leading-snug tracking-[-0.015em] text-text">{q.short}</p>
              <blockquote className="mt-2 t-small text-muted">“{q.quote}”</blockquote>
              <div className="mt-auto pt-5">
                <Person name={q.name} role={q.role} year={q.year} c={THEMES[q.theme].c} />
              </div>
            </figure>
          </li>
        ))}
      </ul>

      {rest.length > 5 && (
        <button
          type="button"
          aria-expanded={all}
          aria-controls="quote-list"
          onClick={() => setAll((v) => !v)}
          className="btn-ghost group mt-6 h-11 px-5 text-[15px]"
        >
          {all ? pp.showFewer : pp.showAll.replace("{n}", String(recommendations.items.length))}
          <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${all ? "rotate-180" : ""}`} strokeWidth={1.5} aria-hidden="true" />
        </button>
      )}
    </>
  );
}
