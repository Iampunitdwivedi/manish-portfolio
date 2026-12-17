"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { onePage as o } from "@/content";
import { LocalTime } from "../ui/LocalTime";
import { openPalette } from "../ui/Dock";
import { MOODS, Owl, type Mood } from "../ui/Owl";
import { ThemeToggle } from "../ui/ThemeToggle";

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** The thin status pill at the top of the page; cycles every few seconds, still under reduced motion. */
export function NowPill() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduced()) return;
    const t = window.setInterval(() => setI((n) => (n + 1) % o.now.length), 3200);
    return () => window.clearInterval(t);
  }, []);
  return (
    <div className="status-pill" aria-hidden="true">
      <span className="now-dot" />
      <span key={i} className="now-text">
        {o.now[i]}
      </span>
    </div>
  );
}

/** My cartoon on a tilted card. A tap turns it over to Ollie. */
export function PhotoCard() {
  const [flipped, setFlipped] = useState(false);
  return (
    <button type="button" onClick={() => setFlipped((f) => !f)} aria-pressed={flipped} aria-label={o.photo.label} className={`photo-card ${flipped ? "is-flipped" : ""}`}>
      <span className="photo-inner">
        <span className="photo-face photo-front">
          <Image src="/avatar-face.jpg" alt={o.photo.alt} width={192} height={192} loading="eager" className="h-full w-full object-cover" />
        </span>
        <span className="photo-face photo-back">
          <Owl mood={flipped ? "wink" : "happy"} follow={false} className="h-16 w-16" />
          <span className="mt-1 text-[11px] font-medium leading-tight">{o.photo.back}</span>
        </span>
      </span>
    </button>
  );
}

/** A card with Ollie: each tap picks a new mood. */
export function OllieCard() {
  const [m, setM] = useState<Mood>("happy");
  const next = () => setM((cur) => MOODS[(MOODS.indexOf(cur) + 1) % MOODS.length]);
  return (
    <button type="button" onClick={next} className="corner-card group text-left" aria-label={`${o.corner.ollie.title}. ${o.corner.ollie.hint}`}>
      <span className="corner-art grad-3">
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

/** Wide screens only: status and place on the left, theme, search and links on the right. */
export function Rails({ links, facts }: { links: { label: string; href: string }[]; facts: string[] }) {
  const [mac, setMac] = useState(true);
  useEffect(() => setMac(/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)), []);
  return (
    <>
      <aside className="rail rail-left" aria-label={o.rails.status}>
        <div>
          <p className="flex items-center gap-2 text-text">
            <span className="avail-dot" aria-hidden="true" />
            {o.rails.status}
          </p>
          <ul className="mt-4 space-y-1">
            {facts.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
        <div>
          <p>{o.rails.basedIn}</p>
          <p className="text-text">{o.rails.place}</p>
          <p className="tnum">{o.rails.coords}</p>
          <p className="mt-2 tnum">
            {o.rails.localTime} <span className="text-text"><LocalTime /></span>
          </p>
        </div>
      </aside>
      <aside className="rail rail-right" aria-label={o.rails.follow}>
        <div className="flex flex-col items-end">
          <div className="flex items-center gap-1">
            <span>{o.rails.theme}</span>
            <ThemeToggle />
          </div>
          <button type="button" onClick={openPalette} className="inline-flex h-11 items-center gap-2 hover:text-text">
            {o.rails.search}
            <kbd className="keycap" suppressHydrationWarning>
              {mac ? "⌘K" : "Ctrl K"}
            </kbd>
          </button>
          <p className="mt-4 border-t border-dashed border-hairline-strong pt-4">{o.rails.follow}</p>
          <ul className="flex flex-col items-end">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} target={l.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 text-text hover:underline">
                  {l.label} ↗
                </a>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </>
  );
}
