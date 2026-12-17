"use client";

import { useEffect, useRef } from "react";

/** A tool preview drawn at 600px wide and scaled to fit its card, so it reads the same at every card size. */
export function Shot({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => el.style.setProperty("--s", String(Math.max(0.3, (el.clientWidth - 32) / 600)));
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={ref} className="work-shot" aria-hidden="true">
      <div className="work-shot-inner">{children}</div>
    </div>
  );
}
