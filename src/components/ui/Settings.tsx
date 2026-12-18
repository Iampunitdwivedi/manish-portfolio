"use client";

import { Moon, Search, Settings2, Snowflake, Sun, Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { onePage as o } from "@/content";
import { openPalette } from "./Dock";

/* ------------------------------------------------------------------ preferences: sound and snow, both off at first */

type Prefs = { sound: boolean; snow: boolean };
const KEY = "site-prefs";
const read = (): Prefs => {
  try {
    return { sound: false, snow: false, ...JSON.parse(localStorage.getItem(KEY) || "{}") };
  } catch {
    return { sound: false, snow: false };
  }
};
/** A short two-note chime, made on the fly, to confirm Sound is on. */
const chime = () => {
  try {
    const ctx = new AudioContext();
    [660, 880].forEach((f, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const t = ctx.currentTime + i * 0.09;
      osc.type = "sine";
      osc.frequency.value = f;
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.08, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
      osc.connect(gain).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.24);
    });
    window.setTimeout(() => ctx.close(), 600);
  } catch {}
};
const toggle = (k: keyof Prefs) => {
  const p = { ...read(), [k]: !read()[k] };
  if (k === "sound" && p.sound) chime();
  localStorage.setItem(KEY, JSON.stringify(p));
  window.dispatchEvent(new CustomEvent("prefs", { detail: p }));
};
export function usePrefs() {
  const [p, setP] = useState<Prefs>({ sound: false, snow: false });
  useEffect(() => {
    setP(read());
    const on = (e: Event) => setP((e as CustomEvent<Prefs>).detail);
    window.addEventListener("prefs", on);
    return () => window.removeEventListener("prefs", on);
  }, []);
  return p;
}

/* ------------------------------------------------------------------ theme, shared by both menus */

function useTheme() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const sync = () => setDark(document.documentElement.classList.contains("dark"));
    sync();
    const mo = new MutationObserver(sync);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => mo.disconnect();
  }, []);
  const flip = () => {
    const next = dark ? "light" : "dark";
    document.documentElement.classList.remove("light", "dark");
    document.documentElement.classList.add(next);
    localStorage.setItem("theme", next);
    window.dispatchEvent(new Event("themechange"));
  };
  return [dark, flip] as const;
}

/** The dock's gear: Commands, Theme, Sound and Snow in one small dark menu. */
export function DockSettings() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const p = usePrefs();
  const [dark, flip] = useTheme();
  useEffect(() => {
    if (!open) return;
    const down = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", down);
    window.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("pointerdown", down);
      window.removeEventListener("keydown", key);
    };
  }, [open]);
  return (
    <div ref={ref} className="dock-gear">
      <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-label={o.settings.label} className="dock-icon">
        <Settings2 className="h-4 w-4" aria-hidden="true" />
      </button>
      {open && (
        <div className="settings-menu" role="group" aria-label={o.settings.label}>
          <button
            type="button"
            className="settings-row"
            onClick={() => {
              setOpen(false);
              openPalette();
            }}
          >
            <span className="inline-flex items-center gap-2">
              <Search className="h-4 w-4" aria-hidden="true" />
              {o.settings.commands}
            </span>
            <kbd className="keycap">⌘K</kbd>
          </button>
          <div className="settings-sep" aria-hidden="true" />
          <button type="button" className="settings-row" onClick={flip}>
            <span>{o.rails.theme}</span>
            <span className="state">{dark ? <Moon className="h-4 w-4" aria-hidden="true" /> : <Sun className="h-4 w-4" aria-hidden="true" />}</span>
          </button>
          <button type="button" role="switch" aria-checked={p.sound} className="settings-row" onClick={() => toggle("sound")}>
            <span>{o.settings.sound}</span>
            <span className="state">
              {p.sound ? o.settings.on : o.settings.off}
              {p.sound ? <Volume2 className="h-4 w-4" aria-hidden="true" /> : <VolumeX className="h-4 w-4" aria-hidden="true" />}
            </span>
          </button>
          <button type="button" role="switch" aria-checked={p.snow} className="settings-row" onClick={() => toggle("snow")}>
            <span>{o.settings.snow}</span>
            <span className="state">
              {p.snow ? o.settings.on : o.settings.off}
              <Snowflake className="h-4 w-4" aria-hidden="true" />
            </span>
          </button>
        </div>
      )}
    </div>
  );
}

/** Sound and Snow rows for the right rail. */
export function RailPrefs() {
  const p = usePrefs();
  return (
    <>
      <button type="button" role="switch" aria-checked={p.sound} onClick={() => toggle("sound")} className="rail-row">
        <span>{o.settings.sound}</span>
        <span className="pref-state">
          {p.sound ? o.settings.on : o.settings.off}
          {p.sound ? <Volume2 className="h-4 w-4" aria-hidden="true" /> : <VolumeX className="h-4 w-4" aria-hidden="true" />}
        </span>
      </button>
      <button type="button" role="switch" aria-checked={p.snow} onClick={() => toggle("snow")} className="rail-row">
        <span>{o.settings.snow}</span>
        <span className="pref-state">
          {p.snow ? o.settings.on : o.settings.off}
          <Snowflake className="h-4 w-4" aria-hidden="true" />
        </span>
      </button>
    </>
  );
}

/** Soft click sounds made on the fly (no files), on links and buttons, when Sound is on. */
export function SoundFx() {
  const p = usePrefs();
  useEffect(() => {
    if (!p.sound) return;
    let ctx: AudioContext | null = null;
    const tick = (e: PointerEvent) => {
      const t = (e.target as Element | null)?.closest?.("a, button");
      if (!t) return;
      ctx ??= new AudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.value = t.tagName === "A" ? 660 : 520;
      gain.gain.setValueAtTime(0.05, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.08);
      osc.connect(gain).connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.09);
    };
    document.addEventListener("pointerdown", tick);
    return () => {
      document.removeEventListener("pointerdown", tick);
      ctx?.close();
    };
  }, [p.sound]);
  return null;
}

/** Gentle falling snow when Snow is on. Off with reduced motion. */
export function Snow() {
  const p = usePrefs();
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current;
    if (!p.snow || !c || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const g = c.getContext("2d")!;
    let w = (c.width = window.innerWidth);
    let h = (c.height = window.innerHeight);
    const flakes = Array.from({ length: 60 }, () => ({ x: Math.random() * w, y: Math.random() * h, r: 1 + Math.random() * 2, s: 0.3 + Math.random() * 0.7, d: Math.random() * 6 }));
    let raf = 0;
    const draw = () => {
      g.clearRect(0, 0, w, h);
      g.fillStyle = document.documentElement.classList.contains("dark") ? "rgba(255,255,255,0.75)" : "rgba(150,160,180,0.6)";
      for (const f of flakes) {
        f.y += f.s;
        f.d += 0.01;
        f.x += Math.sin(f.d) * 0.3;
        if (f.y > h + 4) {
          f.y = -4;
          f.x = Math.random() * w;
        }
        g.beginPath();
        g.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        g.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    const resize = () => {
      w = c.width = window.innerWidth;
      h = c.height = window.innerHeight;
    };
    window.addEventListener("resize", resize);
    draw();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      g.clearRect(0, 0, w, h);
    };
  }, [p.snow]);
  return p.snow ? <canvas ref={ref} className="snow" aria-hidden="true" /> : null;
}
