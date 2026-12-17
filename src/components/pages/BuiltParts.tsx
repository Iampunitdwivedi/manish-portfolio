"use client";

import {
  Hourglass,
  LayoutDashboard,
  TextSearch,
  ChevronDown,
  Shapes,
  Wallet,
  ArrowRightLeft,
  ArrowUpRight,
  BookOpen,
  Bot,
  Braces,
  Briefcase,
  CalendarDays,
  ChartLine,
  Compass,
  FileText,
  Flame,
  Gauge,
  Inbox,
  Kanban,
  LayoutGrid,
  MessageSquare,
  Network,
  Scale,
  ScanSearch,
  Search,
  Send,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";
import { useEffect, useState } from "react";
import { builtPage as bp, ui, type BuiltCategory, type PanelKey } from "@/content";
import { CandidateBoard, PayrollPanel, SourcingPanel, TrialPanel } from "../ui/Panels";
import { ToolBoard } from "./ToolBoard";
import { iconFor } from "./toolIcons";

const panelFor: Record<PanelKey, () => React.ReactElement> = {
  board: () => <CandidateBoard />,
  sourcing: SourcingPanel,
  trial: TrialPanel,
  payroll: PayrollPanel,
};
export { iconFor };

/** Each category has one icon. */
const CATS: Record<BuiltCategory, typeof Kanban> = { Recruiting: Briefcase, Sourcing: Search, "People Ops": Users, Automation: Zap };
/** Each category has one colour; its tools wear it. */
const CAT_C: Record<BuiltCategory, string> = { Recruiting: "#2f6fec", Sourcing: "#0d9488", "People Ops": "#8b5cf6", Automation: "#e0901a" };
/** Featured tools have no icon field; each takes the icon of what its preview shows. */
const PANEL_ICON: Record<PanelKey, typeof Kanban> = { board: LayoutDashboard, sourcing: TextSearch, trial: Hourglass, payroll: Wallet };
const slug = (c: string) => c.toLowerCase().replace(/\s+/g, "-");

type Tool = { title: string; text: string; category: BuiltCategory; icon: typeof Kanban; href?: string; repo?: string; panel?: PanelKey };
/** Every tool once: the free ones, the ones with a preview, then the rest. */
const TOOLS: Tool[] = [
  ...bp.live.map((t) => ({ ...t, icon: iconFor[t.icon] ?? Compass })),
  ...bp.featured.map((t) => ({ ...t, icon: PANEL_ICON[t.panel] })),
  ...bp.more.map((t) => ({ ...t, icon: iconFor[t.icon] ?? Kanban })),
];

/** One tool as a row: icon, name, a Free tag and links when it is public, and a Preview toggle when it has one. */
function ToolRow({ t }: { t: Tool }) {
  const [open, setOpen] = useState(false);
  const Panel = t.panel ? panelFor[t.panel] : null;
  return (
    <li className="tool-row">
      <div className="row row-top">
        <span className="tone-icon h-8 w-8" style={{ "--c": CAT_C[t.category] } as React.CSSProperties} aria-hidden="true">
          <t.icon className="h-4 w-4" strokeWidth={1.75} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-2">
            <span className="row-title">{t.title}</span>
            {t.href && <span className="tag">{bp.freeBadge}</span>}
          </span>
          <span className="mt-0.5 block text-[14px] text-muted">{t.text}</span>
          {(t.href || Panel) && (
            <span className="mt-2 flex flex-wrap gap-x-4">
              {t.href && (
                <a href={t.href} target="_blank" rel="noopener noreferrer" className="row-link">
                  {bp.tryIt}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="sr-only">
                    {t.title}, {ui.newTab}
                  </span>
                </a>
              )}
              {t.repo && (
                <a href={t.repo} target="_blank" rel="noopener noreferrer" className="row-link">
                  {bp.code}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="sr-only">
                    {t.title} on GitHub, {ui.newTab}
                  </span>
                </a>
              )}
              {Panel && (
                <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} className="row-link">
                  {open ? bp.hidePreview : bp.showPreview}
                  <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true" />
                </button>
              )}
            </span>
          )}
        </span>
      </div>
      {Panel && open && (
        <div className="tool-preview">
          <Panel />
        </div>
      )}
    </li>
  );
}

/** The only place tools are described: one filter bar, an optional board, then one list grouped by category. */
export function BuiltBrowser() {
  const [cat, setCat] = useState<BuiltCategory | null>(null);
  const [board, setBoard] = useState(false);
  const count = (c: BuiltCategory | null) => TOOLS.filter((t) => !c || t.category === c).length;
  const groups = bp.categories.filter((c) => !cat || c === cat);

  return (
    <>
      <div role="group" aria-label={bp.filterLabel} className="filter-bar">
        {[null, ...bp.categories].map((c) => (
          <button key={c ?? "all"} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className="filter-chip press">
            {c ?? bp.allTools}
            <span className="n">{count(c)}</span>
          </button>
        ))}
      </div>

      <p className="mt-4 flex flex-wrap items-center gap-2 text-[14px] text-muted">
        <span className="tag">{bp.freeBadge}</span>
        <span className="tag">{bp.noSignIn}</span>
        {bp.liveLead}
      </p>

      <button type="button" onClick={() => setBoard((b) => !b)} aria-expanded={board} aria-controls="board" className="btn-ghost press mt-4 h-11 px-4 text-[15px]">
        <Shapes className="h-4 w-4" aria-hidden="true" />
        {board ? bp.board.hide : bp.board.play}
      </button>
      {board && <ToolBoard cat={cat} />}

      {groups.map((g) => {
        const Icon = CATS[g];
        return (
          <section key={g} id={slug(g)} aria-labelledby={`${slug(g)}-title`} className="tool-group">
            <h2 id={`${slug(g)}-title`} className="sec-title flex items-center gap-2">
              <span className="tone-icon h-8 w-8" style={{ "--c": CAT_C[g] } as React.CSSProperties} aria-hidden="true">
                <Icon className="h-4 w-4" strokeWidth={1.75} />
              </span>
              {g}
            </h2>
            <p className="sec-lead">{bp.categoryNotes[g]}</p>
            <ul className="rows mt-4">
              {TOOLS.filter((t) => t.category === g).map((t) => (
                <ToolRow key={t.title} t={t} />
              ))}
            </ul>
          </section>
        );
      })}
    </>
  );
}
