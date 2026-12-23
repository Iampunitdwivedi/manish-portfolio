"use client";

import { useState } from "react";
import { onePage as o } from "@/content";
import { MOODS, Owl, type Mood } from "../ui/Owl";

/** A card with Ollie: each tap picks a new mood. */
export function OllieCard() {
  const [m, setM] = useState<Mood>("happy");
  const next = () => setM((cur) => MOODS[(MOODS.indexOf(cur) + 1) % MOODS.length]);
  return (
    <button type="button" onClick={next} className="corner-card group text-left" aria-label={`${o.corner.ollie.title}. ${o.corner.ollie.hint}`}>
      <span className="corner-art">
        <Owl mood={m} follow={false} className="h-20 w-20 transition-transform duration-200 group-hover:-rotate-6" />
      </span>
      <span className="min-w-0">
        <span className="corner-label">{o.corner.ollie.label}</span>
        <span className="block text-[14px] font-medium text-text">{o.corner.ollie.title}</span>
        <span className="block text-[13px] text-muted">
          {o.corner.ollie.moods} · <span className="capitalize">{m}</span>
        </span>
        <span className="mt-1 block text-[12px] text-muted">{o.corner.ollie.hint} →</span>
      </span>
    </button>
  );
}
