"use client";

import { pebble } from "@/content";

/**
 * Pebble: a small, smooth grey stone with sleepy eyes and one leaf. Calm and patient.
 * Sits once per page above the footer and never floats over content.
 * Breathes slowly (4s); on hover, a small nod. All motion is off with reduced motion.
 */
export function Pebble() {
  return (
    <div className="pebble" role="img" aria-label={pebble.label} title={pebble.title}>
      <svg viewBox="0 0 64 56" width="64" height="56" aria-hidden="true">
        <ellipse className="pebble-shadow" cx="32" cy="52" rx="20" ry="2.5" />
        <g className="pebble-body">
          <g className="pebble-nod">
            <path className="pebble-stem" d="M31 15 C31 12 31.5 10 33 8" />
            <path className="pebble-leaf" d="M33 8 C35 3 41 2 44 4 C42 8 37 10 33 8 Z" />
            <path className="pebble-stone" d="M8 36 C8 22 19 14 33 14 C47 14 57 22 57 35 C57 45 48 50 32 50 C17 50 8 46 8 36 Z" />
            <path className="pebble-shade" d="M12 41 C17 47 26 49 33 49 C45 49 53 46 56 39 C52 44 44 46 33 46 C24 46 16 45 12 41 Z" />
            {/* sleepy eyes: two soft downward arcs */}
            <path className="pebble-eye" d="M20.5 31 C22 33 26 33 27.5 31" />
            <path className="pebble-eye" d="M36.5 31 C38 33 42 33 43.5 31" />
            <path className="pebble-mouth" d="M30 38 C31.2 39.2 32.8 39.2 34 38" />
          </g>
        </g>
      </svg>
    </div>
  );
}
