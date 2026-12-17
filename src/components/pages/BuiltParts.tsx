"use client";

import {
  Shapes,
  ArrowRightLeft,
  ArrowUpRight,
  BookOpen,
  Bot,
  Braces,
  Briefcase,
  CalendarDays,
  ChartLine,
  ClipboardCheck,
  Compass,
  FileText,
  Flame,
  Gauge,
  Inbox,
  Kanban,
  LayoutGrid,
  ListFilter,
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

/** Each category has one colour and one icon. A tool's icon takes its category's colour, so the page reads by colour. */
const CATS: Record<BuiltCategory, { icon: typeof Kanban; c: string }> = {
  Recruiting: { icon: Briefcase, c: "#2f6fec" },
  Sourcing: { icon: Search, c: "#0d9488" },
  "People Ops": { icon: Users, c: "#8b5cf6" },
  Automation: { icon: Zap, c: "#e0901a" },
};
const ALL_TONE = "#ff6a55";
const tone = (c: string) => ({ "--c": c }) as React.CSSProperties;

function Tile({ icon: Icon, c, size = "md" }: { icon: typeof Kanban; c: string; size?: "sm" | "md" | "lg" }) {
  const box = "h-8 w-8"; // one 32px tile everywhere
  return (
    <span className={`tone-icon ${box}`} style={tone(c)} aria-hidden="true">
      <Icon className="h-4 w-4" strokeWidth={1.75} />
    </span>
  );
}

/** A tool's category as a small coloured tag: icon tile and name. */
function CatTag({ cat }: { cat: BuiltCategory }) {
  return (
    <span className="flex items-center gap-2" style={tone(CATS[cat].c)}>
      <Tile icon={CATS[cat].icon} c={CATS[cat].c} size="sm" />
      <span className="tone-label">{cat}</span>
    </span>
  );
}

/** Category tiles that filter the page, a free-to-try pair, featured tools with product panels, then every other tool grouped by category. */
export function BuiltBrowser() {
  const [cat, setCat] = useState<BuiltCategory | null>(null);
  // null = not chosen yet: CSS shows the board from 640px and keeps it tucked away on phones (no layout jump)
  const [board, setBoard] = useState<boolean | null>(null);
  const [wide, setWide] = useState(true);
  useEffect(() => setWide(window.matchMedia("(min-width: 640px)").matches), []);
  const open = board ?? wide;
  // cards re-mounted by a filter change skip the scroll reveal and show at once
  useEffect(() => {
    if (cat !== null) document.querySelectorAll(".panel-in:not(.in), .reveal:not(.in)").forEach((el) => el.classList.add("in"));
  }, [cat]);
  const featured = bp.featured.filter((f) => !cat || f.category === cat);
  const live = bp.live.filter((l) => !cat || l.category === cat);
  // biggest group first, so the two columns come out close to even
  const groups = bp.categories
    .filter((c) => !cat || c === cat)
    .map((c) => ({ cat: c, tools: bp.more.filter((m) => m.category === c) }))
    .filter((g) => g.tools.length > 0)
    .sort((a, b) => b.tools.length - a.tools.length);
  const columns: (typeof groups)[] = [[], []];
  const height = [0, 0];
  for (const g of groups) {
    const k = height[0] <= height[1] ? 0 : 1;
    columns[k].push(g);
    height[k] += g.tools.length + 1.5; // the header counts as about one and a half rows
  }
  const count = (c: BuiltCategory | null) => [...bp.live, ...bp.featured, ...bp.more].filter((t) => !c || t.category === c).length;
  const linkCls =
    "inline-flex h-11 items-center gap-1 rounded-lg border border-hairline bg-surface px-4 t-small text-text transition-colors duration-200 hover:border-hairline-strong";

  const filters: {
    key: BuiltCategory | null;
    label: string;
    note?: string;
    icon: typeof Kanban;
    c: string;
  }[] = [
    { key: null, label: bp.allTools, icon: LayoutGrid, c: ALL_TONE },
    ...bp.categories.map((c) => ({
      key: c,
      label: c,
      note: bp.categoryNotes[c],
      icon: CATS[c].icon,
      c: CATS[c].c,
    })),
  ];

  return (
    <>
      {/* the filter: one slim chip per category with how many tools it holds; the chosen category's note shows under the row */}
      <div role="group" aria-label={bp.filterLabel} className="filter-bar">
        {filters.map((f) => (
          <button key={f.label} type="button" aria-pressed={cat === f.key} onClick={() => setCat(f.key)} className="filter-chip cat-tile press">
            <f.icon className="h-4 w-4" aria-hidden="true" />
            {f.label}
            <span className="n">{count(f.key)}</span>
          </button>
        ))}
      </div>

      {/* the draggable board stays tucked away until asked for; it follows the same filter */}
      <button type="button" onClick={() => setBoard(!open)} aria-expanded={open} aria-controls="board" className="btn-ghost press mt-4 h-11 px-4 text-[15px]">
        <Shapes className="h-4 w-4" aria-hidden="true" />
        {board === null ? (
          <>
            <span className="lbl-wide">{bp.board.hide}</span>
            <span className="lbl-phone">{bp.board.play}</span>
          </>
        ) : open ? (
          bp.board.hide
        ) : (
          bp.board.play
        )}
      </button>
      {board !== false && (
        <div className={board === null ? "board-auto" : ""}>
          <ToolBoard cat={cat} />
        </div>
      )}

      {live.length > 0 && (
        <section aria-labelledby="live" className="mt-12">
          <h2 id="live" className="t-section">
            {bp.liveTitle}
          </h2>
          <p className="mt-1 t-small text-muted">{bp.liveLead}</p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {live.map((l) => {
              const Icon = iconFor[l.icon] ?? Compass;
              const c = CATS[l.category].c;
              return (
                <li key={l.title} className="card group flex h-full flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <Tile icon={Icon} c={c} />
                    <span className="flex gap-1.5">
                      <span className="tone-pill">{bp.freeBadge}</span>
                      <span className="tone-pill">{bp.noSignIn}</span>
                    </span>
                  </div>
                  <p className="tone-label mt-4">{l.category}</p>
                  <h3 className="mt-1 t-card text-text">{l.title}</h3>
                  <p className="mt-2 t-small text-muted">{l.text}</p>
                  <div className="mt-auto flex flex-wrap gap-2 pt-4">
                    <a href={l.href} target="_blank" rel="noopener noreferrer" className={linkCls}>
                      {bp.tryIt}
                      <ArrowUpRight className="h-4 w-4 text-muted" strokeWidth={1.5} aria-hidden="true" />
                      <span className="sr-only">
                        {l.title}, {ui.newTab}
                      </span>
                    </a>
                    <a href={l.repo} target="_blank" rel="noopener noreferrer" className={linkCls}>
                      {bp.code}
                      <ArrowUpRight className="h-4 w-4 text-muted" strokeWidth={1.5} aria-hidden="true" />
                      <span className="sr-only">
                        {l.title} on GitHub, {ui.newTab}
                      </span>
                    </a>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {featured.length > 0 && (
        <section aria-labelledby="featured" className="mt-12">
          <h2 id="featured" className="sr-only">
            {bp.featuredTitle}
          </h2>
          <ul className="grid gap-y-8">
            {featured.map((f) => {
              const Panel = panelFor[f.panel];
              return (
                <li key={f.title} className="flex h-full flex-col">
                  <div className="reveal panel-in flex-1">
                    <Panel />
                  </div>
                  <div className="mt-4">
                    <CatTag cat={f.category} />
                  </div>
                  <h3 className="mt-2 t-card text-text">{f.title}</h3>
                  <p className="mt-1 t-small text-muted">{f.text}</p>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {groups.length > 0 && (
        <section aria-labelledby="more" className="mt-12">
          <h2 id="more" className="t-section">
            {bp.moreTitle}
          </h2>
          {/* one card per category, in its colour: a header with the count, then its tools. Not links, so no hover lift. */}
          <div className={`mt-6 grid items-start gap-3 ${groups.length > 1 ? "sm:grid-cols-2" : ""}`}>
            {columns
              .filter((col) => col.length > 0)
              .map((col, ci) => (
                <div key={ci} className="flex flex-col gap-3">
                  {col.map((g) => {
                    const { icon, c } = CATS[g.cat];
                    return (
                      <section
                        key={g.cat}
                        aria-labelledby={`group-${g.cat.replace(/\s+/g, "-").toLowerCase()}`}
                        className="reveal card overflow-hidden p-0!"
                      >
                        <header className="flex items-center gap-3 border-b border-hairline px-4 py-3">
                          <Tile icon={icon} c={c} />
                          {/* the group's name and its one-line note (the filter chips above show only names) */}
                          <div className="min-w-0 flex-1">
                            <h3 id={`group-${g.cat.replace(/\s+/g, "-").toLowerCase()}`} className="t-card text-text">
                              {g.cat}
                            </h3>
                            <p className="t-small text-muted">{bp.categoryNotes[g.cat]}</p>
                          </div>
                          <span className="tone-pill tnum">
                            {g.tools.length} {bp.toolsWord}
                          </span>
                        </header>
                        <ul className="divide-y divide-hairline">
                          {g.tools.map((m) => (
                            <li key={m.title} className="flex items-start gap-3 px-4 py-3">
                              <Tile icon={iconFor[m.icon] ?? Kanban} c={c} size="sm" />
                              <div className="min-w-0 flex-1">
                                <h4 className="t-card text-text">{m.title}</h4>
                                <p className="mt-0.5 t-small text-muted">{m.text}</p>
                              </div>
                            </li>
                          ))}
                        </ul>
                      </section>
                    );
                  })}
                </div>
              ))}
          </div>
        </section>
      )}
    </>
  );
}
