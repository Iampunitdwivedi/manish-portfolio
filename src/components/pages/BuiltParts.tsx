"use client";

import { ArrowUpRight, Briefcase, ChevronDown, Code2, Hourglass, Kanban, LayoutDashboard, Search, Shapes, TextSearch, Users, Wallet, Zap } from "lucide-react";
import { useState } from "react";
import { builtPage as bp, ui, type BuiltCategory, type PanelKey } from "@/content";
import { CandidateBoard, PayrollPanel, SourcingPanel, TrialPanel } from "../ui/Panels";
import { ToolBoard } from "./ToolBoard";
import { iconFor } from "./toolIcons";

export { iconFor };

const panelFor: Record<PanelKey, () => React.ReactElement> = {
  board: () => <CandidateBoard live />,
  sourcing: SourcingPanel,
  trial: TrialPanel,
  payroll: PayrollPanel,
};
/** Each category has one icon and one colour; its tools wear them. */
const CATS: Record<BuiltCategory, typeof Kanban> = { Recruiting: Briefcase, Sourcing: Search, "People Ops": Users, Automation: Zap };
const CAT_C: Record<BuiltCategory, string> = { Recruiting: "#534AB7", Sourcing: "#0F6E56", "People Ops": "#B0336A", Automation: "#925700" };
/** Each preview tab shows the icon of what its preview shows. */
const PANEL_ICON: Record<PanelKey, typeof Kanban> = { board: LayoutDashboard, sourcing: TextSearch, trial: Hourglass, payroll: Wallet };
const slug = (c: string) => c.toLowerCase().replace(/\s+/g, "-");
const tone = (c: BuiltCategory) => ({ "--c": CAT_C[c] }) as React.CSSProperties;
export const TOOL_COUNT = bp.live.length + bp.featured.length + bp.more.length;

/** 1. The four tools with a live preview: pick one with a tab, see it run in a framed window. */
export function BuiltShowcase() {
  const [i, setI] = useState(0);
  const t = bp.featured[i];
  const Panel = panelFor[t.panel];
  return (
    <div>
      <div role="tablist" aria-label={bp.showcase.title} className="filter-bar">
        {bp.featured.map((f, n) => {
          const Icon = PANEL_ICON[f.panel];
          return (
            <button
              key={f.title}
              type="button"
              role="tab"
              id={`show-tab-${n}`}
              aria-selected={i === n}
              aria-pressed={i === n}
              aria-controls="show-panel"
              tabIndex={i === n ? 0 : -1}
              onClick={() => setI(n)}
              onKeyDown={(e) => {
                const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
                if (!step) return;
                const next = (n + step + bp.featured.length) % bp.featured.length;
                setI(next);
                document.getElementById(`show-tab-${next}`)?.focus();
              }}
              className="filter-chip press"
            >
              <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              {f.title}
            </button>
          );
        })}
      </div>
      <div role="tabpanel" id="show-panel" aria-labelledby={`show-tab-${i}`} className="mt-4">
        <div className={`show-stage grad-${i + 1}`}>
          <div className="show-window" key={t.panel}>
            <Panel />
          </div>
        </div>
        <p className="mt-3 flex flex-wrap items-baseline gap-x-2">
          <span className="row-title">{t.title}</span>
          <span className="row-sub">{t.text}</span>
        </p>
      </div>
    </div>
  );
}

/** 2. The two public tools, side by side. */
export function BuiltFree() {
  return (
    <ul className="free-grid">
      {bp.live.map((t) => {
        const Icon = iconFor[t.icon] ?? Search;
        return (
          <li key={t.title} className="free-card">
            <span className="tone-icon h-8 w-8" style={tone(t.category)} aria-hidden="true">
              <Icon className="h-4 w-4" strokeWidth={1.75} />
            </span>
            <span className="row-title mt-3">{t.title}</span>
            <span className="row-sub flex-1">{t.text}</span>
            <span className="mt-2 flex gap-4">
              <a href={t.href} target="_blank" rel="noopener noreferrer" className="row-link">
                {bp.tryIt}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="sr-only">
                  {t.title}, {ui.newTab}
                </span>
              </a>
              <a href={t.repo} target="_blank" rel="noopener noreferrer" className="row-link">
                <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                {bp.code}
                <span className="sr-only">
                  {t.title} on GitHub, {ui.newTab}
                </span>
              </a>
            </span>
          </li>
        );
      })}
    </ul>
  );
}

/** 3. Every other tool, by team: names only, tap one for a single line. Then the optional board. */
export function BuiltRest() {
  const [board, setBoard] = useState(false);
  return (
    <>
      <div className="rest-grid">
        {bp.categories.map((c) => {
          const tools = bp.more.filter((t) => t.category === c);
          const Icon = CATS[c];
          return (
            <section key={c} id={slug(c)} aria-labelledby={`${slug(c)}-title`} className="rest-card">
              <h3 id={`${slug(c)}-title`} className="flex items-center gap-2">
                <span className="tone-icon h-8 w-8" style={tone(c)} aria-hidden="true">
                  <Icon className="h-4 w-4" strokeWidth={1.75} />
                </span>
                <span className="row-title">{c}</span>
                <span className="rest-n">{tools.length}</span>
              </h3>
              <ul className="mt-2">
                {tools.map((t) => (
                  <li key={t.title}>
                    <details className="rest-item">
                      <summary>
                        <span className="flex-1">{t.title}</span>
                        <ChevronDown className="rest-chev h-3.5 w-3.5" aria-hidden="true" />
                      </summary>
                      <p className="row-sub pb-2">{t.text}</p>
                    </details>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
      <button type="button" onClick={() => setBoard((b) => !b)} aria-expanded={board} aria-controls="board" className="btn-ghost press mt-6 h-11 px-4 text-[15px]">
        <Shapes className="h-4 w-4" aria-hidden="true" />
        {board ? bp.board.hide : bp.board.play.replace("{n}", String(TOOL_COUNT))}
      </button>
      {board && <ToolBoard cat={null} />}
    </>
  );
}
