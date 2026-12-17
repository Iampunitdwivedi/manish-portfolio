"use client";

import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { onePage as o } from "@/content";
import { LocalTime } from "../ui/LocalTime";
import { openPalette } from "../ui/Dock";
import { MOODS, Owl, type Mood } from "../ui/Owl";
import { ThemeToggle } from "../ui/ThemeToggle";

/** The thin status pill at the top: cycles through what I am doing now, and slides away once the reader scrolls. */
export function NowPill() {
  const [hidden, setHidden] = useState(false);
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setI((n) => (n + 1) % o.now.length), 3200);
    return () => window.clearInterval(t);
  }, []);
  useEffect(() => {
    const on = () => setHidden(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <div className={`status-pill ${hidden ? "is-hidden" : ""}`} aria-hidden="true">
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

/** Wide screens only (1280px up), on every page: status, now and place on the left; theme, search and links on the right. */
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
        <div className="rail-panel">
          <div className="rail-row">
            <span>{o.rails.theme}</span>
            <ThemeToggle />
          </div>
          <button type="button" onClick={openPalette} className="rail-row">
            <span>{o.rails.search}</span>
            <kbd className="keycap" suppressHydrationWarning>
              {mac ? "⌘K" : "Ctrl K"}
            </kbd>
          </button>
          <p className="rail-label">{o.rails.follow}</p>
          <ul>
            {links.map((l) => {
              const Icon = /linkedin/i.test(l.href) ? Linkedin : /github/i.test(l.href) ? Github : Mail;
              return (
                <li key={l.href}>
                  <a href={l.href} target={l.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="rail-row rail-link">
                    <span className="inline-flex items-center gap-2">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      {l.label}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </aside>
    </>
  );
}
