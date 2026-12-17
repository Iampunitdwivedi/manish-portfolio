"use client";

import { useEffect } from "react";

/** Fire the plane from any element (the copy buttons call this). */
export const flyPlane = (from?: Element | null) => window.dispatchEvent(new CustomEvent("fly-plane", { detail: { from: from ?? null } }));

const PLANE = `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M21 3 3 10.5l7 2.5 2.5 7L21 3Z"/><path d="M10 13 21 3"/></svg>`;

/**
 * The signature animation: a line-style paper plane in the accent colour. When someone clicks an email link or
 * copies my email, it flies a short curved path up and away from the button and fades (about 700ms).
 * Pebble listens for "paper-plane" and watches it go. Nothing happens with reduced motion.
 */
export function PaperPlane() {
  useEffect(() => {
    const launch = (from: Element | null) => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const r = from?.getBoundingClientRect();
      const x0 = r ? r.left + r.width / 2 : window.innerWidth / 2;
      const y0 = r ? r.top + r.height / 2 : window.innerHeight / 2;
      const el = document.createElement("span");
      el.className = "plane";
      el.setAttribute("aria-hidden", "true");
      el.innerHTML = PLANE;
      el.style.left = `${x0 - 11}px`;
      el.style.top = `${y0 - 11}px`;
      document.body.appendChild(el);
      // a short arc: out to the right, then up
      const dx = Math.min(160, window.innerWidth - x0 - 24);
      const pts = [
        [0, 0, 0, 1],
        [dx * 0.35, -18, -8, 1],
        [dx * 0.7, -60, -18, 0.9],
        [dx, -120, -28, 0],
      ];
      const anim = el.animate(
        pts.map(([x, y, rot, o]) => ({ transform: `translate(${x}px, ${y}px) rotate(${rot}deg)`, opacity: o })),
        { duration: 700, easing: "cubic-bezier(0.33, 0, 0.2, 1)", fill: "forwards" },
      );
      window.dispatchEvent(new CustomEvent("paper-plane", { detail: { x: x0 + dx * 0.7, y: y0 - 60 } }));
      anim.onfinish = () => el.remove();
    };
    const onFly = (e: Event) => launch((e as CustomEvent<{ from: Element | null }>).detail?.from ?? null);
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href^="mailto:"]');
      if (a) launch(a);
    };
    window.addEventListener("fly-plane", onFly);
    document.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener("fly-plane", onFly);
      document.removeEventListener("click", onClick, true);
    };
  }, []);
  return null;
}

/** A light dashed trail that draws itself once when it scrolls into view, ending in the plane. */
export function PlaneTrail({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 64" className={`plane-trail draw ${className}`} fill="none" aria-hidden="true">
      <defs>
        <mask id="trail-mask">
          <path className="trail-reveal" d="M4 56 C 50 58, 80 20, 120 30 S 180 40, 196 16" stroke="#fff" strokeWidth="4" pathLength="1" />
        </mask>
      </defs>
      <path d="M4 56 C 50 58, 80 20, 120 30 S 180 40, 196 16" className="trail-line" mask="url(#trail-mask)" />
      <g className="trail-plane" transform="translate(194 4) rotate(8)">
        <path d="M17 1 1 7.5l6 2.2 2.2 6L17 1Z" />
        <path d="M7 9.7 17 1" />
      </g>
    </svg>
  );
}
