"use client";

import { ChevronUp, Search } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { onePage as o, pageLinks, ui } from "@/content";
import { DockSettings } from "../one/Playful";
import { ThemeToggle } from "./ThemeToggle";

export const openPalette = () => window.dispatchEvent(new Event("open-palette"));

const items = [{ label: o.dock.home, href: "/" }, ...pageLinks.map((p) => ({ label: p.label, href: p.href }))];

/**
 * The site's navigation: a small dark dock floating at the bottom centre. From 768px it lists every page, then
 * search and the theme switch. Below that it shows Home and a Menu that opens the pages upwards.
 */
export function Dock() {
  const pathname = usePathname();
  const [menu, setMenu] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const current = items.find((i) => i.href === pathname) ?? items[0];

  useEffect(() => setMenu(false), [pathname]);
  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenu(false);
        btn.current?.focus();
      }
    };
    const onDown = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setMenu(false);
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [menu]);

  return (
    <nav ref={ref} aria-label="Main" className="dock">
      {menu && (
        <ul id="dock-menu" className="dock-menu dock-phone">
          {items.map((i) => (
            <li key={i.href}>
              <Link href={i.href} aria-current={i.href === pathname ? "page" : undefined} className="dock-menu-link">
                {i.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
      <div className="dock-bar">
        {/* phones: the current page, then a menu */}
        <Link href={current.href} className="dock-link dock-phone" aria-current="page">
          {current.label}
        </Link>
        <button
          ref={btn}
          type="button"
          onClick={() => setMenu((m) => !m)}
          aria-expanded={menu}
          aria-controls="dock-menu"
          aria-label={menu ? ui.menuClose : ui.menuOpen}
          className="dock-link dock-phone gap-1"
        >
          {o.dock.menu}
          <ChevronUp className={`h-3.5 w-3.5 transition-transform ${menu ? "" : "rotate-180"}`} aria-hidden="true" />
        </button>
        {/* tablet and up: every page */}
        <ul className="dock-wide flex items-center">
          {items.map((i) => (
            <li key={i.href}>
              <Link href={i.href} aria-current={i.href === pathname ? "page" : undefined} className="dock-link">
                {i.label}
              </Link>
            </li>
          ))}
        </ul>
        <span className="dock-sep" aria-hidden="true" />
        <button type="button" onClick={openPalette} aria-keyshortcuts="Meta+K Control+K" title={ui.paletteTitle} className="dock-icon">
          <Search className="h-4 w-4" aria-hidden="true" />
          <span className="sr-only">{ui.paletteLabel}</span>
        </button>
        <span className="dock-theme">
          <ThemeToggle />
        </span>
        <DockSettings />
      </div>
    </nav>
  );
}
