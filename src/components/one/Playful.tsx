"use client";

import { Settings2, Snowflake, Volume2, VolumeX } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { onePage as o } from "@/content";
import { Owl } from "../ui/Owl";
import { ThemeToggle } from "../ui/ThemeToggle";

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ------------------------------------------------------------------ settings: sound and snow */

type Prefs = { sound: boolean; snow: boolean };
const KEY = "playful-prefs";
const read = (): Prefs => {
  try {
    return { sound: false, snow: false, ...JSON.parse(localStorage.getItem(KEY) || "{}") };
  } catch {
    return { sound: false, snow: false };
  }
};
const write = (p: Prefs) => {
  localStorage.setItem(KEY, JSON.stringify(p));
  window.dispatchEvent(new CustomEvent("prefs", { detail: p }));
};

function usePrefs() {
  const [p, setP] = useState<Prefs>({ sound: false, snow: false });
  useEffect(() => {
    setP(read());
    const on = (e: Event) => setP((e as CustomEvent<Prefs>).detail);
    window.addEventListener("prefs", on);
    return () => window.removeEventListener("prefs", on);
  }, []);
  const set = (k: keyof Prefs) => write({ ...read(), [k]: !read()[k] });
  return [p, set] as const;
}

/** Sound and Snow as two switch rows. Used in the right rail and in the dock's settings menu. */
export function PrefRows() {
  const [p, set] = usePrefs();
  return (
    <>
      <button type="button" role="switch" aria-checked={p.sound} onClick={() => set("sound")} className="rail-row">
        <span>{o.settings.sound}</span>
        <span className="pref-state">
          {p.sound ? <Volume2 className="h-4 w-4" aria-hidden="true" /> : <VolumeX className="h-4 w-4" aria-hidden="true" />}
          {p.sound ? o.settings.on : o.settings.off}
        </span>
      </button>
      <button type="button" role="switch" aria-checked={p.snow} onClick={() => set("snow")} className="rail-row">
        <span>{o.settings.snow}</span>
        <span className="pref-state">
          <Snowflake className="h-4 w-4" aria-hidden="true" />
          {p.snow ? o.settings.on : o.settings.off}
        </span>
      </button>
    </>
  );
}

/** The dock's settings button (below 1280px, where the rail is hidden): theme, sound and snow in a small menu. */
export function DockSettings() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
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
    <div ref={ref} className="dock-settings">
      <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-label={o.settings.label} className="dock-icon">
        <Settings2 className="h-4 w-4" aria-hidden="true" />
      </button>
      {open && (
        <div className="settings-menu" role="group" aria-label={o.settings.label}>
          <div className="rail-row">
            <span>{o.rails.theme}</span>
            <ThemeToggle />
          </div>
          <PrefRows />
        </div>
      )}
    </div>
  );
}

/** Soft click sounds (made on the fly, no files) on links and buttons, when Sound is on. */
export function SoundFx() {
  const [p] = usePrefs();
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
      gain.gain.setValueAtTime(0.06, ctx.currentTime);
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

/** Gentle falling snow behind everything, when Snow is on. Off with reduced motion. */
export function Snow() {
  const [p] = usePrefs();
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current;
    if (!p.snow || !c || reduced()) return;
    const g = c.getContext("2d")!;
    let w = (c.width = window.innerWidth);
    let h = (c.height = window.innerHeight);
    const flakes = Array.from({ length: 70 }, () => ({ x: Math.random() * w, y: Math.random() * h, r: 1 + Math.random() * 2.2, s: 0.3 + Math.random() * 0.8, d: Math.random() * 6 }));
    let raf = 0;
    const draw = () => {
      g.clearRect(0, 0, w, h);
      g.fillStyle = document.documentElement.classList.contains("dark") ? "rgba(255,255,255,0.8)" : "rgba(160,170,190,0.7)";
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
  return <canvas ref={ref} className={`snow ${p.snow ? "is-on" : ""}`} aria-hidden="true" />;
}

/* ------------------------------------------------------------------ peelable photo stickers */

/** Drag to peel a sticker off and carry it anywhere; a tap (no drag) turns it over. */
function Sticker({ className, label, front, back }: { className: string; label: string; front: React.ReactNode; back: React.ReactNode }) {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [peel, setPeel] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const drag = useRef<{ sx: number; sy: number; ox: number; oy: number; moved: boolean } | null>(null);

  const down = (e: React.PointerEvent) => {
    drag.current = { sx: e.clientX, sy: e.clientY, ox: pos.x, oy: pos.y, moved: false };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const move = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.sx;
    const dy = e.clientY - d.sy;
    if (!d.moved && Math.hypot(dx, dy) < 5) return;
    d.moved = true;
    setPeel(true);
    setPos({ x: d.ox + dx, y: d.oy + dy });
  };
  const up = () => {
    const d = drag.current;
    drag.current = null;
    setPeel(false);
    if (d && !d.moved) setFlipped((f) => !f);
  };
  const key = (e: React.KeyboardEvent) => {
    const step = e.shiftKey ? 40 : 12;
    const k: Record<string, [number, number]> = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] };
    if (k[e.key]) {
      e.preventDefault();
      setPos((p) => ({ x: p.x + k[e.key][0], y: p.y + k[e.key][1] }));
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setFlipped((f) => !f);
    }
  };

  return (
    <button
      type="button"
      aria-pressed={flipped}
      aria-label={label}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
      onKeyDown={key}
      onClick={(e) => e.preventDefault()}
      className={`sticker ${className} ${peel ? "is-peeling" : ""} ${flipped ? "is-flipped" : ""}`}
      style={{ "--x": `${pos.x}px`, "--y": `${pos.y}px` } as React.CSSProperties}
    >
      <span className="photo-inner">
        <span className="photo-face photo-front">{front}</span>
        <span className="photo-face photo-back">{back}</span>
      </span>
    </button>
  );
}

/** Two cartoon stickers in the hero: the full me behind, my face in front. */
export function PhotoStickers() {
  return (
    <span className="stickers">
      <Sticker
        className="sticker-back"
        label={o.stickers.fullLabel}
        front={<Image src="/avatar-full.jpg" alt={o.stickers.fullAlt} width={192} height={192} loading="eager" className="h-full w-full object-cover object-[50%_15%]" />}
        back={<span className="px-1 text-[12px] font-medium leading-tight">{o.stickers.fullBack}</span>}
      />
      <Sticker
        className="sticker-front"
        label={o.photo.label}
        front={<Image src="/avatar-face.jpg" alt={o.photo.alt} width={192} height={192} loading="eager" className="h-full w-full object-cover" />}
        back={
          <>
            <Owl mood="wink" follow={false} className="h-14 w-14" />
            <span className="mt-1 text-[12px] font-medium leading-tight">{o.photo.back}</span>
          </>
        }
      />
    </span>
  );
}

/* ------------------------------------------------------------------ a pencil you can throw */

/** A pencil lying on the dotted table: drag it and let go to throw it; it slides, spins and bounces off the edges. */
export function ThrowPencil() {
  const box = useRef<HTMLDivElement>(null);
  const el = useRef<HTMLButtonElement>(null);
  const s = useRef({ x: 0, y: 0, r: -14, vx: 0, vy: 0, vr: 0, drag: false, lx: 0, ly: 0, lt: 0 });
  const raf = useRef(0);

  const paint = () => {
    const p = s.current;
    if (el.current) el.current.style.transform = `translate(${p.x}px, ${p.y}px) rotate(${p.r}deg)`;
  };
  const bounds = () => {
    const b = box.current!.getBoundingClientRect();
    const e = el.current!.getBoundingClientRect();
    return { w: b.width - e.width / 1.2, h: b.height - 40 };
  };
  const step = () => {
    const p = s.current;
    if (p.drag) return;
    const { w, h } = bounds();
    p.x += p.vx;
    p.y += p.vy;
    p.r += p.vr;
    if (p.x < 0 || p.x > w) {
      p.vx *= -0.6;
      p.x = Math.max(0, Math.min(w, p.x));
    }
    if (p.y < 0 || p.y > h) {
      p.vy *= -0.6;
      p.y = Math.max(0, Math.min(h, p.y));
    }
    p.vx *= 0.94;
    p.vy *= 0.94;
    p.vr *= 0.93;
    paint();
    if (Math.abs(p.vx) + Math.abs(p.vy) + Math.abs(p.vr) > 0.1) raf.current = requestAnimationFrame(step);
  };

  useEffect(() => {
    const p = s.current;
    const b = box.current;
    if (b) {
      p.x = b.clientWidth - 200;
      p.y = b.clientHeight - 56;
    }
    paint();
    return () => cancelAnimationFrame(raf.current);
  }, []);

  const down = (e: React.PointerEvent) => {
    cancelAnimationFrame(raf.current);
    Object.assign(s.current, { drag: true, lx: e.clientX, ly: e.clientY, lt: performance.now(), vx: 0, vy: 0, vr: 0 });
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const move = (e: React.PointerEvent) => {
    const p = s.current;
    if (!p.drag) return;
    const now = performance.now();
    const dt = Math.max(16, now - p.lt);
    const dx = e.clientX - p.lx;
    const dy = e.clientY - p.ly;
    p.x += dx;
    p.y += dy;
    p.vx = (dx / dt) * 16;
    p.vy = (dy / dt) * 16;
    p.vr = p.vx * 0.8;
    Object.assign(p, { lx: e.clientX, ly: e.clientY, lt: now });
    paint();
  };
  const up = () => {
    s.current.drag = false;
    if (reduced()) return;
    raf.current = requestAnimationFrame(step);
  };

  return (
    <div ref={box} className="pencil-table" aria-hidden="true">
      <button ref={el} type="button" tabIndex={-1} className="throw-pencil" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
        <svg viewBox="0 0 200 40" width="160" height="32">
          <rect x="30" y="12" width="130" height="16" rx="2" fill="#f5c542" />
          <rect x="30" y="12" width="130" height="5" fill="#ffd966" />
          <rect x="30" y="23" width="130" height="5" fill="#e0a92a" />
          <rect x="160" y="12" width="14" height="16" fill="#c9ccd1" />
          <rect x="174" y="12" width="14" height="16" rx="3" fill="#f08a8a" />
          <path d="M30 12 L8 20 L30 28 Z" fill="#f1d3a8" />
          <path d="M8 20 L15 17.5 L15 22.5 Z" fill="#3b3b3b" />
        </svg>
      </button>
      <span className="hand-note pencil-note">{o.hand.pencil}</span>
    </div>
  );
}
