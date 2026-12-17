"use client";

import { X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { ollie } from "@/content";
import { MOODS, Owl, type Mood } from "./Owl";

const asOwl = (m: string): Mood => ((MOODS as readonly string[]).includes(m) ? (m as Mood) : "happy");
const MIN_KEY = "ollie-min";

/** Mood, line and click reactions, shared by the corner owl and the footer owl. */
function useOllie() {
  const [mood, setMood] = useState("happy");
  const [line, setLine] = useState<string | null>(null);
  const clicks = useRef(0);
  const hideTimer = useRef<number>(0);
  const say = useCallback((m: string, l: string | null) => {
    setMood(m);
    setLine(l);
    window.clearTimeout(hideTimer.current);
    if (l) hideTimer.current = window.setTimeout(() => setLine(null), 3600);
  }, []);
  useEffect(() => () => window.clearTimeout(hideTimer.current), []);
  const react = () => {
    const r = ollie.reactions[clicks.current % ollie.reactions.length];
    clicks.current += 1;
    say(r.mood, r.line);
  };
  return { mood, setMood, line, say, react };
}

/**
 * The corner companion: Ollie the owl, on screens 1280px and wider (hidden while the footer, which has its own Ollie, is on screen), where it sits in the empty margin beside
 * the content and never covers text or links. Its mood follows the section in view or the page; a click gets
 * a reaction. It can be minimised to a small button, and that choice is remembered.
 * On the home page it appears once the hero has scrolled away.
 */
export function OllieCompanion() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [scrolled, setVisible] = useState(!onHome);
  const [footerInView, setFooterInView] = useState(false);
  // the footer has its own Ollie, so the corner one steps aside while the footer is on screen
  const visible = scrolled && !footerInView;
  useEffect(() => {
    const f = document.querySelector("footer");
    if (!f) return;
    const io = new IntersectionObserver(([e]) => setFooterInView(e.isIntersecting));
    io.observe(f);
    return () => io.disconnect();
  }, [pathname]);
  const [min, setMin] = useState(false);
  const { mood, setMood, line, react } = useOllie();

  useEffect(() => {
    try {
      setMin(localStorage.getItem(MIN_KEY) === "1");
    } catch {}
  }, []);
  const setMinimised = (v: boolean) => {
    setMin(v);
    try {
      localStorage.setItem(MIN_KEY, v ? "1" : "0");
    } catch {}
  };

  // subpages: the page sets the mood
  useEffect(() => {
    if (onHome) return;
    setVisible(true);
    const o = ollie.pages[pathname];
    if (o) setMood(o.mood);
  }, [onHome, pathname, setMood]);

  // home: show after the hero, and react to the section in view
  useEffect(() => {
    if (!onHome) return;
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const o = e.isIntersecting ? ollie.sections[e.target.id] : undefined;
          if (o) setMood(o.mood);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    Object.keys(ollie.sections).forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, [onHome, setMood]);

  return (
    <div
      className={`fixed bottom-4 right-3 z-30 hidden transition-[opacity,transform] duration-200 xl:block ${
        visible ? "opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      {min ? (
        <button
          type="button"
          onClick={() => setMinimised(false)}
          aria-label={ollie.restoreLabel}
          tabIndex={visible ? 0 : -1}
          className="inline-flex h-11 w-11 items-end justify-center overflow-hidden rounded-full border border-hairline bg-surface transition-colors duration-150 hover:border-hairline-strong"
        >
          <Owl mood="sleepy" className="h-8 w-8" follow={false} />
        </button>
      ) : (
        <div className="group relative">
          {line && (
            <p
              key={line}
              role="status"
              className="bubble-in absolute bottom-full right-0 mb-2 w-max max-w-[180px] rounded-xl border border-hairline bg-surface px-3 py-2 t-small text-text"
            >
              {line}
            </p>
          )}
          <button type="button" onClick={react} aria-label={ollie.buttonLabel} tabIndex={visible ? 0 : -1} className="relative inline-flex h-14 w-14 items-end justify-center rounded-2xl">
            <Owl mood={asOwl(mood)} className="h-full w-full" follow={mood === "happy"} />
          </button>
          <button
            type="button"
            onClick={() => setMinimised(true)}
            aria-label={ollie.minimiseLabel}
            tabIndex={visible ? 0 : -1}
            className="absolute -left-2 -top-2 inline-flex h-6 w-6 items-center justify-center rounded-full border border-hairline bg-surface text-muted opacity-0 transition-opacity duration-150 after:absolute after:-inset-2.5 after:content-[''] hover:text-text focus-visible:opacity-100 group-hover:opacity-100"
          >
            <X className="h-3 w-3" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );

}

/** Ollie as the footer's mark, beside the name and role, at every width. A click gets a reaction, shown under the role. */
export function FooterOllie({ name, tagline }: { name: string; tagline: string }) {
  const { mood, line, react } = useOllie();
  return (
    <div className="flex items-start gap-3">
      <button type="button" onClick={react} aria-label={ollie.buttonLabel} className="inline-flex h-12 w-12 shrink-0 items-end justify-center">
        <Owl mood={asOwl(mood)} className="h-12 w-12" follow={false} />
      </button>
      <div className="pt-1">
        <p className="text-[15px] font-semibold tracking-[-0.01em] text-text">{name}</p>
        <p className="t-small text-muted">{tagline}</p>
        <p role="status" className="mt-1 min-h-[1.55em] t-small text-text">
          {line ?? ""}
        </p>
      </div>
    </div>
  );
}
