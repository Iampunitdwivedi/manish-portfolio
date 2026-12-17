"use client";

import { useEffect, useRef, useState } from "react";
import { builtPreview, panels } from "@/content";

/**
 * Product panels: HTML/CSS mock-ups of tools, in a window frame with three dots,
 * a toolbar and a content area. All data is fake and generic.
 */
export function Window({ title, children, className = "" }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`window relative flex flex-col ${className}`}>
      <div className="flex h-11 items-center gap-3 border-b border-hairline bg-surface px-4">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-hairline-strong" />
          <span className="h-2.5 w-2.5 rounded-full bg-hairline-strong" />
          <span className="h-2.5 w-2.5 rounded-full bg-hairline-strong" />
        </span>
        <span className="t-small text-muted">{title}</span>
      </div>
      {children}
    </div>
  );
}

type Activity = { who: string; text: string; when: string };
const LAST = 4; // the Joined column
const TICK = 3200;

/**
 * 1. Candidate board: five columns of initials. With `live`, one card moves a stage every few seconds,
 *    pausing while the pointer is over it, while it is off screen, and always under reduced motion.
 *    Neutral greys throughout; only the Joined dot is green, because that is a status.
 */
export function CandidateBoard({ live = false }: { live?: boolean }) {
  const b = builtPreview.board;
  const [cols, setCols] = useState<string[][]>(() => b.cards.map((c) => [...c]));
  const [activity, setActivity] = useState<Activity[]>(() => b.activity.map((a) => ({ ...a })));
  const [moved, setMoved] = useState<string | null>(null);
  const paused = useRef(false);
  const onScreen = useRef(false);
  const step = useRef(0);
  const current = useRef(cols);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!live || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = root.current;
    const io = new IntersectionObserver(([e]) => (onScreen.current = e.isIntersecting));
    if (el) io.observe(el);
    const id = window.setInterval(() => {
      if (paused.current || !onScreen.current || document.hidden) return;
      const next = current.current.map((c) => [...c]);
      // walk the stages in turn and move the first one that has someone waiting
      for (let k = 0; k < LAST; k++) {
        const from = (step.current + k) % LAST;
        if (next[from].length === 0) continue;
        step.current = from + 1;
        const who = next[from].shift()!;
        next[from + 1].push(who);
        // keep the board the same size: the longest-joined card starts again at Sourced
        if (next[LAST].length > 2) next[0].push(next[LAST].shift()!);
        current.current = next;
        setCols(next);
        setMoved(who);
        setActivity((a) => [{ who, text: `${b.movedLabel} ${b.columns[from + 1]}`, when: b.justNow }, ...a].slice(0, 3));
        // one move the first time it is seen, then it rests: nothing on the site loops
        window.clearInterval(id);
        return;
      }
    }, TICK);
    return () => {
      window.clearInterval(id);
      io.disconnect();
    };
  }, [live, b]);

  return (
    <div ref={root} className="h-full" onPointerEnter={() => (paused.current = true)} onPointerLeave={() => (paused.current = false)}>
      <Window title={b.title} className="h-full">
        <div className="flex items-center justify-between gap-4 border-b border-hairline px-4 py-3">
          <span className="t-small text-text">{b.role}</span>
          <span className="t-label">
            {cols.flat().length} {b.countLabel}
          </span>
        </div>
        {live && <p className="sr-only">{b.liveLabel}</p>}
        <div className="grid flex-1 grid-cols-5 gap-2 p-3 sm:gap-3 sm:p-4" aria-hidden="true">
          {b.columns.map((col, i) => (
            <div key={col} className="min-w-0">
              <p className="flex items-center gap-1.5 truncate pb-2 text-[11px] font-medium text-muted sm:text-[12px]">
                <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${i === LAST ? "bg-ok" : "bg-faint"}`} />
                {col}
              </p>
              <div className="space-y-2">
                {cols[i].map((c) => (
                  <div key={c} className={`board-card flex items-center gap-2 rounded-lg border border-hairline bg-surface p-2 ${moved === c ? "is-new" : ""}`}>
                    <span className="stage-avatar h-6 w-6 text-[10px]">{c}</span>
                    <span className="hidden h-1.5 flex-1 rounded-full bg-hairline md:block" />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="border-t border-hairline px-4 py-3" aria-hidden="true">
          <p className="pb-2 text-[12px] font-medium text-muted">{b.activityLabel}</p>
          <ul className="space-y-2">
            {activity.map((a, i) => (
              <li key={a.who + a.when + i} className="flex items-center gap-3 text-[13px] text-muted">
                <span className="stage-avatar h-5 w-5 text-[9px]">{a.who}</span>
                <span className="flex-1 truncate">{a.text}</span>
                <span className="font-mono tnum">{a.when}</span>
              </li>
            ))}
          </ul>
        </div>
      </Window>
    </div>
  );
}
/** 2. Search-string builder: a job description goes in, strings come out. */
export function SourcingPanel() {
  const s = panels.sourcing;
  return (
    <Window title={s.title} className="h-full">
      <div className="grid flex-1 items-start gap-3 p-4 md:grid-cols-2" aria-hidden="true">
        <div className="rounded-lg border border-hairline bg-surface p-3">
          <p className="pb-2 text-[12px] font-medium text-muted">{s.inLabel}</p>
          <p className="text-[13px] leading-relaxed text-text">{s.jd}</p>
        </div>
        <div className="space-y-2">
          <p className="text-[12px] font-medium text-muted">{s.outLabel}</p>
          {s.strings.map((x) => (
            <div key={x.network} className="rounded-lg border border-hairline bg-surface p-3">
              <p className="text-[12px] text-ember">{x.network}</p>
              <p className="mt-1 break-words font-mono text-[11px] leading-relaxed text-muted">{x.text}</p>
            </div>
          ))}
        </div>
      </div>
    </Window>
  );
}

/** 3. Trial tracker: generic "Trial day N of 60" rows with progress bars. */
export function TrialPanel() {
  const t = panels.trial;
  return (
    <Window title={t.title} className="h-full">
      <ul className="flex-1 divide-y divide-hairline" aria-hidden="true">
        {t.rows.map((r) => (
          <li key={r.who} className="flex items-center gap-3 px-4 py-3">
            <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-surface font-mono text-[10px] text-text">{r.who}</span>
            <span className="min-w-0 flex-1">
              <span className="block text-[13px] text-text">
                {t.dayLabel} <span className="font-mono tnum">{r.day}</span> {t.ofLabel} <span className="font-mono tnum">{r.total}</span>
              </span>
              <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-hairline-strong">
                <span className="block h-full rounded-full bg-ember" style={{ width: `${(r.day / r.total) * 100}%` }} />
              </span>
            </span>
            <span className="shrink-0 text-[12px] text-muted">{r.status}</span>
          </li>
        ))}
      </ul>
    </Window>
  );
}

/** 4. Payroll checks: a checklist flagged green or amber. No amounts. */
export function PayrollPanel() {
  const p = panels.payroll;
  return (
    <Window title={p.title} className="h-full">
      <p className="border-b border-hairline px-4 py-3 t-small text-muted">{p.caption}</p>
      <ul className="flex-1 divide-y divide-hairline" aria-hidden="true">
        {p.items.map((i) => (
          <li key={i.text} className="flex items-center gap-3 px-4 py-3 text-[13px]">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: i.ok ? "var(--ok)" : "var(--ill-gold)" }} />
            <span className="flex-1 text-text">{i.text}</span>
            <span className="text-[12px] font-medium text-muted">{i.ok ? p.okLabel : p.flagLabel}</span>
          </li>
        ))}
      </ul>
    </Window>
  );
}

/** 5. X-Ray Finder: one query, the networks it covers. */
export function XRayPanel() {
  const x = panels.xray;
  return (
    <Window title={x.title}>
      <div className="space-y-4 p-4" aria-hidden="true">
        <div>
          <p className="pb-2 text-[12px] font-medium text-muted">{x.queryLabel}</p>
          <p className="rounded-lg border border-hairline bg-surface p-3 font-mono text-[12px] leading-relaxed text-text">{x.query}</p>
        </div>
        <div>
          <p className="pb-2 text-[12px] font-medium text-muted">{x.networksLabel}</p>
          <ul className="flex flex-wrap gap-2">
            {x.networks.map((n) => (
              <li key={n} className="rounded-full border border-hairline bg-surface px-3 py-1 text-[12px] text-text">
                {n}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Window>
  );
}

/** 6. Boolean Search Stringer: one role, a string per place to search. */
export function BooleanPanel() {
  const x = panels.boolean;
  return (
    <Window title={x.title}>
      <div className="p-4" aria-hidden="true">
        <p className="rounded-lg border border-hairline bg-surface px-3 py-2 text-[13px] text-text">{x.role}</p>
        <ul className="mt-3 space-y-2">
          {x.strings.map((s) => (
            <li key={s.target} className="rounded-lg border border-hairline bg-surface p-3">
              <p className="text-[12px] font-medium text-text">{s.target}</p>
              <p className="mt-1 break-words font-mono text-[11px] leading-relaxed text-muted">{s.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </Window>
  );
}
