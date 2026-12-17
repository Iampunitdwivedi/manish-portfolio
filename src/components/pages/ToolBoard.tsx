"use client";

import { ArrowUpRight, ChartLine, X, ClipboardCheck, Kanban, Search, Wallet } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { builtPage as bp, ui, type BuiltCategory } from "@/content";
import { iconFor } from "./BuiltParts";

type Tool = { title: string; text: string; category: BuiltCategory; icon: typeof Kanban; href?: string; free?: boolean };

const panelIcon: Record<string, typeof Kanban> = { board: Kanban, sourcing: Search, trial: ClipboardCheck, payroll: Wallet };
const GRAD: Record<BuiltCategory, string> = { Recruiting: "grad-2", Sourcing: "grad-4", "People Ops": "grad-6", Automation: "grad-5" };

const TOOLS: Tool[] = [
  ...bp.live.map((t) => ({ title: t.title, text: t.text, category: t.category, icon: iconFor[t.icon] ?? Search, href: t.href, free: true })),
  ...bp.featured.map((t) => ({ title: t.title, text: t.text, category: t.category, icon: panelIcon[t.panel] ?? ChartLine })),
  ...bp.more.map((t) => ({ title: t.title, text: t.text, category: t.category, icon: iconFor[t.icon] ?? ChartLine })),
];

const CARD_W = 168;
const CARD_H = 92;
/** Small, repeatable wobble for each card so the table looks hand-placed. */
const jitter = (i: number, k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1) * 2 - 1;

type Pos = { x: number; y: number; r: number };

function layout(width: number): { pos: Pos[]; height: number; cardW: number } {
  const pad = 16;
  const cols = Math.max(2, Math.floor((width - pad * 2) / (CARD_W + 16)));
  const cellW = (width - pad * 2) / cols;
  const cellH = CARD_H + (cols <= 2 ? 16 : 36);
  const cardW = Math.min(CARD_W, cellW - 8);
  const pos = TOOLS.map((_, i) => {
    const col = i % cols;
    const row = Math.floor(i / cols);
    return {
      x: Math.round(pad + col * cellW + (cellW - cardW) / 2 + jitter(i, 1) * 8),
      y: Math.round(pad + 44 + row * cellH + jitter(i, 2) * 8),
      r: Math.round(jitter(i, 3) * 40) / 10,
    };
  });
  const rows = Math.ceil(TOOLS.length / cols);
  return { pos, height: pad * 2 + 44 + rows * cellH + 64, cardW: Math.floor(cardW) };
}

/** All 22 tools as cards on a dotted table: drag them anywhere, tap one to read about it, filter by category. */
export function ToolBoard() {
  const boardRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [pos, setPos] = useState<Pos[]>([]);
  const [height, setHeight] = useState(720);
  const [cardW, setCardW] = useState(CARD_W);
  const [z, setZ] = useState<number[]>(() => TOOLS.map((_, i) => i));
  const [sel, setSel] = useState<number | null>(null);
  const [cat, setCat] = useState<BuiltCategory | null>(null);
  const moved = useRef(false);
  const drag = useRef<{ i: number; sx: number; sy: number; ox: number; oy: number } | null>(null);
  const top = useRef(TOOLS.length);

  const tidy = useCallback((w: number) => {
    const l = layout(w);
    setPos(l.pos);
    setHeight(l.height);
    setCardW(l.cardW);
  }, []);

  useEffect(() => {
    const el = boardRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => {
      const w = Math.round(e.contentRect.width);
      setWidth((old) => {
        if (old !== w) tidy(w);
        return w;
      });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [tidy]);

  const raise = (i: number) => {
    top.current += 1;
    const t = top.current;
    setZ((zz) => zz.map((v, j) => (j === i ? t : v)));
  };
  const clamp = (i: number, x: number, y: number) => ({
    ...pos[i],
    x: Math.max(-40, Math.min(width - 60, x)),
    y: Math.max(0, Math.min(height - 40, y)),
  });

  const onDown = (i: number) => (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { i, sx: e.clientX, sy: e.clientY, ox: pos[i].x, oy: pos[i].y };
    moved.current = false;
    raise(i);
  };
  const onMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.sx;
    const dy = e.clientY - d.sy;
    if (Math.abs(dx) + Math.abs(dy) > 4) moved.current = true;
    if (!moved.current) return;
    setPos((p) => p.map((v, j) => (j === d.i ? { ...clamp(j, d.ox + dx, d.oy + dy), r: 0 } : v)));
  };
  const onUp = () => {
    const d = drag.current;
    drag.current = null;
    if (!d) return;
    if (!moved.current) setSel(d.i);
    else setPos((p) => p.map((v, j) => (j === d.i ? { ...v, r: Math.round(jitter(Date.now(), 1) * 30) / 10 } : v)));
  };
  const onKey = (i: number) => (e: React.KeyboardEvent<HTMLButtonElement>) => {
    const step = e.shiftKey ? 48 : 16;
    const delta: Record<string, [number, number]> = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] };
    const m = delta[e.key];
    if (m) {
      e.preventDefault();
      raise(i);
      setPos((p) => p.map((v, j) => (j === i ? clamp(j, v.x + m[0], v.y + m[1]) : v)));
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setSel(i);
    }
  };

  const counts = useMemo(() => {
    const c: Record<string, number> = {};
    TOOLS.forEach((t) => (c[t.category] = (c[t.category] ?? 0) + 1));
    return c;
  }, []);
  const chosen = sel === null ? null : TOOLS[sel];
  // the detail card sits just under the chosen card (or above it near the bottom), inside the board
  const detailW = Math.min(320, width - 24);
  const at =
    sel === null || !pos[sel]
      ? undefined
      : {
          width: detailW,
          left: Math.max(12, Math.min(width - detailW - 12, pos[sel].x)),
          top: pos[sel].y + CARD_H + 140 > height - 70 ? Math.max(12, pos[sel].y - 130) : pos[sel].y + CARD_H + 12,
        };

  return (
    <section aria-labelledby="board-title" className="mb-14">
      <div className="mb-3 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 id="board-title" className="sec-title">
            {bp.board.title}
          </h2>
          <p className="body">{bp.board.hint}</p>
          <p className="sr-only">{bp.board.keys}</p>
        </div>
        <button type="button" onClick={() => tidy(width)} className="board-btn">
          {bp.board.tidy}
        </button>
      </div>

      <div ref={boardRef} className="tool-board" style={{ height }} role="group" aria-label={bp.board.label}>
        <p className="sticky-note board-sticky" aria-hidden="true">
          {bp.board.sticky}
        </p>
        <Pencil />
        {pos.length > 0 &&
          TOOLS.map((t, i) => {
            const Icon = t.icon;
            const dim = cat !== null && t.category !== cat;
            return (
              <button
                key={t.title}
                type="button"
                onPointerDown={onDown(i)}
                onPointerMove={onMove}
                onPointerUp={onUp}
                onPointerCancel={onUp}
                onKeyDown={onKey(i)}
                aria-pressed={sel === i}
                aria-label={`${t.title}, ${t.category}`}
                className={`board-card ${sel === i ? "is-selected" : ""} ${dim ? "is-dim" : ""}`}
                style={{ transform: `translate(${pos[i].x}px, ${pos[i].y}px) rotate(${pos[i].r}deg)`, zIndex: z[i], width: cardW }}
              >
                <span className={`board-card-top ${GRAD[t.category]}`}>
                  <span className="board-card-icon">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  {t.free && <span className="board-free">{bp.freeBadge}</span>}
                </span>
                <span className="board-card-title">{t.title}</span>
                <span className="board-card-cat">{t.category}</span>
              </button>
            );
          })}

        <div className="board-detail" aria-live="polite" style={at} hidden={!chosen}>
          {chosen ? (
            <>
              <span className={`board-card-icon ${GRAD[chosen.category]}`} aria-hidden="true">
                <chosen.icon className="h-4 w-4" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[14px] font-medium text-text">
                  {chosen.title} <span className="font-normal text-muted">· {chosen.category}</span>
                </span>
                <span className="block text-[13px] text-muted">{chosen.text}</span>
                {chosen.href && (
                  <a href={chosen.href} target="_blank" rel="noopener noreferrer" className="board-btn mt-2">
                    {bp.board.open}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="sr-only">{ui.newTab}</span>
                  </a>
                )}
              </span>
              <button type="button" onClick={() => setSel(null)} aria-label={ui.menuClose} className="board-close">
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </>
          ) : null}
        </div>

        <div className="board-tabs" role="toolbar" aria-label={bp.filterLabel}>
          <button type="button" aria-pressed={cat === null} onClick={() => setCat(null)} className="board-tab">
            {bp.all} <span className="tnum opacity-60">{TOOLS.length}</span>
          </button>
          {bp.categories.map((c) => (
            <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(cat === c ? null : c)} className="board-tab">
              {c} <span className="tnum opacity-60">{counts[c]}</span>
            </button>
          ))}
        </div>
      </div>

    </section>
  );
}

/** A yellow pencil lying on the table. Decorative. */
function Pencil() {
  return (
    <svg className="board-pencil" viewBox="0 0 200 40" aria-hidden="true">
      <g transform="rotate(-14 100 20)">
        <rect x="30" y="12" width="130" height="16" rx="2" fill="#f5c542" />
        <rect x="30" y="12" width="130" height="5" fill="#ffd966" />
        <rect x="30" y="23" width="130" height="5" fill="#e0a92a" />
        <rect x="160" y="12" width="14" height="16" fill="#c9ccd1" />
        <rect x="174" y="12" width="14" height="16" rx="3" fill="#f08a8a" />
        <path d="M30 12 L8 20 L30 28 Z" fill="#f1d3a8" />
        <path d="M8 20 L15 17.5 L15 22.5 Z" fill="#3b3b3b" />
      </g>
    </svg>
  );
}
