"use client";

import { useEffect, useRef, useState } from "react";
import { proof } from "@/content";
import { CountUp } from "../ui/CountUp";
import { followPointer, TAP_MS } from "./glow";

/** The three numbers. Pointing at one lights it under the cursor, counts it up again and swaps its label for where the
    number comes from; the other two step back. Leaving puts it all back. On a phone a tap does the same for a moment. */
export function StatCards() {
  const [on, setOn] = useState<number | null>(null);
  const [plays, setPlays] = useState(() => proof.items.map(() => 0));
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const enter = (i: number) => {
    window.clearTimeout(timer.current);
    setOn(i);
    setPlays((p) => p.map((n, k) => (k === i ? n + 1 : n)));
  };

  return (
    <ul className={`hero-counts hero-proof ${on === null ? "" : "has-on"}`}>
      {proof.items.map((p, i) => (
        <li
          key={p.label}
          className={`lit-card ${on === i ? "is-on" : ""}`}
          onPointerEnter={(e) => {
            if (e.pointerType !== "mouse") return;
            followPointer(e);
            enter(i);
          }}
          onPointerMove={(e) => e.pointerType === "mouse" && followPointer(e)}
          onPointerLeave={(e) => e.pointerType === "mouse" && setOn(null)}
          onPointerUp={(e) => {
            if (e.pointerType === "mouse") return;
            followPointer(e);
            enter(i);
            timer.current = window.setTimeout(() => setOn(null), TAP_MS);
          }}
        >
          <span className="hero-count-n tnum">
            <CountUp to={p.value} suffix={p.suffix} play={plays[i]} />
          </span>
          <span className="stat-swap row-sub">
            <span>{p.label}</span>
            <span>{p.detail}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
