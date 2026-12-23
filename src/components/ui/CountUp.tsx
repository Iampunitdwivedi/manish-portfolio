"use client";

import { useEffect, useRef, useState } from "react";

/** A key number that counts up once, the first time it scrolls into view, and again each time `play`
    goes up: from the number on show when `to` changed, else from part-way. Shows the final value straight away with reduced motion or without JavaScript (the server renders it). */
export function CountUp({ to, suffix = "", play = 0 }: { to: number; suffix?: string; play?: number }) {
  const [n, setN] = useState(to);
  const ref = useRef<HTMLSpanElement>(null);
  const shown = useRef(to);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const show = (v: number) => {
      shown.current = v;
      setN(v);
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return show(to);
    let raf = 0;
    const run = (from: number, ms: number) => {
      const start = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, Math.max(0, (t - start) / ms));
        show(Math.round(from + (to - from) * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    if (play > 0) {
      run(shown.current === to ? Math.round(to * 0.6) : shown.current, 700); // from 60%, so the number keeps its two digits
      return () => cancelAnimationFrame(raf);
    }
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) return; // already on screen: leave it
    show(0);
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      run(0, 900);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to, play]);
  return (
    <span ref={ref} className="tnum">
      {n}
      {suffix && <span className="count-suffix">{suffix}</span>}
    </span>
  );
}
