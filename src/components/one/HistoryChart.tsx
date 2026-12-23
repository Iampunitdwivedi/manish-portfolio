"use client";

import { useEffect, useRef, useState } from "react";
import { proof } from "@/content";
import { CountUp } from "../ui/CountUp";
import { followPointer, TAP_MS } from "./glow";

const { history } = proof;
const first = history.points[0];
const last = history.points.length - 1;

/** Offer acceptance by year. Pointing at a year gives it the accent, marks the 2021 level across the chart and turns the
    headline into that year's change since 2021. Leaving goes back to the latest year. On a phone a tap does the same. */
export function HistoryChart() {
  const [lit, setLit] = useState(false);
  const [on, setOn] = useState<number | null>(null);
  const [play, setPlay] = useState(0);
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const pick = (i: number | null) => {
    window.clearTimeout(timer.current);
    if (i === on) return;
    setOn(i);
    setPlay((n) => n + 1);
  };
  /** The year closest to the pointer, so the gaps between bars never drop the selection. */
  const nearest = (e: React.PointerEvent<HTMLOListElement>) => {
    const away = [...e.currentTarget.children].map((li) => {
      const r = li.getBoundingClientRect();
      return Math.abs(e.clientX - (r.left + r.width / 2));
    });
    return away.indexOf(Math.min(...away));
  };

  const shown = history.points[on ?? last];
  const isStart = shown === first;
  const label = on === null ? `${history.label} ${first.year}` : isStart ? `${history.startLabel} ${first.year}` : `${history.fromLabel} ${first.year} ${history.toLabel} ${shown.year}`;

  return (
    <figure
      className={`history lit-card ${lit ? "is-on" : ""}`}
      onPointerEnter={(e) => e.pointerType === "mouse" && setLit(true)}
      onPointerMove={(e) => e.pointerType === "mouse" && followPointer(e)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setLit(false)}
      onPointerUp={(e) => e.pointerType !== "mouse" && followPointer(e)}
    >
      <figcaption className="history-head">
        <span>
          <span className="hero-count-n">
            {isStart ? "" : "+"}
            <CountUp to={isStart ? first.value : shown.value - first.value} suffix={isStart ? "%" : ` ${history.unit}`} play={play} />
          </span>
          <span key={label} className={`row-sub history-label ${play > 0 ? "is-new" : ""}`}>
            {label}
          </span>
        </span>
        <span className="history-source">{history.source}</span>
      </figcaption>
      <ol
        className={`history-bars ${on === null ? "" : "has-on"}`}
        style={{ "--from": first.value } as React.CSSProperties}
        onPointerMove={(e) => e.pointerType === "mouse" && pick(nearest(e))}
        onPointerLeave={(e) => e.pointerType === "mouse" && pick(null)}
        onPointerUp={(e) => {
          if (e.pointerType === "mouse") return;
          pick(nearest(e));
          setLit(true);
          timer.current = window.setTimeout(() => {
            setLit(false);
            setOn(null);
            setPlay((n) => n + 1);
          }, TAP_MS);
        }}
      >
        {history.points.map((pt, i) => (
          <li key={pt.year} className={i === (on ?? last) ? "is-lit" : undefined} style={{ "--v": pt.value, "--i": i } as React.CSSProperties}>
            <span className="history-plot">
              <span className="history-col">
                <span className="history-value tnum">{pt.value}%</span>
                <span className="history-bar" aria-hidden="true" />
              </span>
            </span>
            <span className="history-year tnum">{pt.year}</span>
          </li>
        ))}
      </ol>
    </figure>
  );
}
