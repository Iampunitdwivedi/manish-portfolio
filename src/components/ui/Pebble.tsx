"use client";

import { useEffect, useRef, useState } from "react";
import { pebble } from "@/content";

/**
 * Pebble: a small, smooth grey stone with half-closed eyes, a tiny mouth and one leaf. Calm and patient.
 * Sits once per page above the footer and never floats over content.
 * Idle: breathes slowly (4s) and blinks now and then. Hover: eyes open and a small nod.
 * When the paper plane flies, Pebble looks towards it. All motion is off with reduced motion.
 */
export function Pebble() {
  const ref = useRef<HTMLDivElement>(null);
  const [look, setLook] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    let t = 0;
    const onPlane = (e: Event) => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      // only when Pebble is on screen
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      const { x, y } = (e as CustomEvent<{ x: number; y: number }>).detail;
      const dx = x - (r.left + r.width / 2);
      const dy = y - (r.top + r.height / 2);
      const d = Math.hypot(dx, dy) || 1;
      setLook({ x: (dx / d) * 1.6, y: (dy / d) * 1.2 });
      window.clearTimeout(t);
      t = window.setTimeout(() => setLook(null), 1100);
    };
    window.addEventListener("paper-plane", onPlane);
    return () => {
      window.removeEventListener("paper-plane", onPlane);
      window.clearTimeout(t);
    };
  }, []);

  const eyes = look ? { transform: `translate(${look.x}px, ${look.y}px)` } : undefined;

  return (
    <div ref={ref} className={`pebble ${look ? "is-watching" : ""}`} role="img" aria-label={pebble.label} title={pebble.title}>
      <svg viewBox="0 0 64 56" width="64" height="56" aria-hidden="true">
        <ellipse className="pebble-shadow" cx="32" cy="52" rx="20" ry="2.5" />
        <g className="pebble-body">
          <g className="pebble-nod">
            {/* the leaf */}
            <path className="pebble-stem" d="M31 15 C31 12 31.5 10 33 8" />
            <path className="pebble-leaf" d="M33 8 C35 3 41 2 44 4 C42 8 37 10 33 8 Z" />
            {/* the stone */}
            <path className="pebble-stone" d="M8 36 C8 22 19 14 33 14 C47 14 57 22 57 35 C57 45 48 50 32 50 C17 50 8 46 8 36 Z" />
            <path className="pebble-shade" d="M12 41 C17 47 26 49 33 49 C45 49 53 46 56 39 C52 44 44 46 33 46 C24 46 16 45 12 41 Z" />
            {/* face */}
            <g className="pebble-eyes" style={eyes}>
              <g className="pebble-eye">
                <ellipse className="pebble-pupil" cx="24" cy="31" rx="2.4" ry="2.4" />
                <rect className="pebble-lid" x="20.5" y="27" width="7" height="3.6" />
              </g>
              <g className="pebble-eye">
                <ellipse className="pebble-pupil" cx="40" cy="31" rx="2.4" ry="2.4" />
                <rect className="pebble-lid" x="36.5" y="27" width="7" height="3.6" />
              </g>
            </g>
            <path className="pebble-mouth" d="M30 38 C31.2 39.2 32.8 39.2 34 38" />
          </g>
        </g>
      </svg>
    </div>
  );
}
