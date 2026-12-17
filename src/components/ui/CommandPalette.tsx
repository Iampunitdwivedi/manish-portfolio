"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Copy, CornerDownLeft, FileText, Github, Hash, Linkedin, Mail, Search, SunMoon } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { closing, homeSections, pageLinks, paletteActions, ui } from "@/content";
import { currentTheme, linkFor, setTheme } from "@/lib/site";
import { AppIcon, type AppIconName } from "./AppIcon";

/** The app icon for each page in the menu. */
const PAGE_ICON: Record<string, AppIconName> = { "/journey": "journey", "/built": "built", "/approach": "approach", "/praise": "praise", "/hello": "hello" };

type Group = keyof typeof ui.paletteGroups;
type Item = { id: string; group: Group; label: string; hint: string; keys?: string; icon: typeof Mail; app?: AppIconName; run: () => void };

const actionIcon: Record<string, typeof Mail> = { email: Mail, copy: Copy, linkedin: Linkedin, github: Github, theme: SunMoon };
const isTyping = (t: EventTarget | null) => t instanceof HTMLElement && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));

/** ⌘K / Ctrl+K: pages, sections and actions, each with its keycap hint. The one signature interaction. */
export function CommandPalette() {
  const router = useRouter();
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  const goSection = useCallback(
    (id: string) => {
      if (pathname !== "/") return router.push(id === "top" ? "/" : `/#${id}`);
      if (id === "top") return window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      const el = document.getElementById(id);
      if (!el) return;
      el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
      el.setAttribute("tabindex", "-1");
      el.focus({ preventScroll: true });
    },
    [pathname, reduce, router],
  );

  const items = useMemo<Item[]>(() => {
    const list: Item[] = [];
    pageLinks.forEach((n) => list.push({ id: `p-${n.href}`, group: "pages", label: n.label, hint: n.href, keys: `g ${n.key}`, icon: FileText, app: PAGE_ICON[n.href], run: () => router.push(n.href) }));
    homeSections.forEach((s) => list.push({ id: `s-${s.id}`, group: "sections", label: s.label, hint: s.hint, keys: `g ${s.key}`, icon: Hash, run: () => goSection(s.id) }));
    paletteActions.forEach((a) =>
      list.push({
        id: `a-${a.id}`,
        group: "actions",
        label: a.label,
        hint: a.hint,
        icon: actionIcon[a.id] ?? ArrowRight,
        run: () => {
          if (a.id === "theme") return setTheme(currentTheme() === "dark" ? "light" : "dark");
          if (a.id === "copy") return void navigator.clipboard?.writeText(closing.email).catch(() => {});
          if (a.id === "email") return void (window.location.href = linkFor("email"));
          window.open(linkFor(a.id), "_blank", "noopener,noreferrer");
        },
      }),
    );
    return list;
  }, [goSection, router]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? items.filter((i) => `${i.label} ${i.hint}`.toLowerCase().includes(q)) : items;
  }, [items, query]);

  const show = useCallback(() => {
    returnFocus.current = document.activeElement as HTMLElement | null;
    setQuery("");
    setIndex(0);
    setOpen(true);
  }, []);
  const hide = useCallback(() => {
    setOpen(false);
    window.setTimeout(() => returnFocus.current?.focus?.({ preventScroll: true }), 0);
  }, []);
  const choose = (item?: Item) => {
    if (!item) return;
    setOpen(false);
    item.run();
  };

  useEffect(() => {
    let gAt = 0;
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        return open ? hide() : show();
      }
      if (open || e.metaKey || e.ctrlKey || e.altKey || isTyping(e.target)) return;
      const key = e.key.toLowerCase();
      if (key === "g") {
        gAt = Date.now();
        return;
      }
      if (gAt && Date.now() - gAt < 1200) {
        gAt = 0;
        const page = pageLinks.find((n) => n.key === key);
        const sec = homeSections.find((s) => s.key === key);
        if (page) {
          e.preventDefault();
          router.push(page.href);
        } else if (sec) {
          e.preventDefault();
          goSection(sec.id);
        }
      }
    };
    const onOpen = () => show();
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-palette", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-palette", onOpen);
    };
  }, [goSection, hide, open, router, show]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);
  useEffect(() => setIndex(0), [query]);
  useEffect(() => {
    document.getElementById(`cmd-${filtered[index]?.id}`)?.scrollIntoView({ block: "nearest" });
  }, [index, filtered]);

  const onInputKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIndex((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      choose(filtered[index]);
    } else if (e.key === "Escape") {
      e.preventDefault();
      hide();
    } else if (e.key === "Tab") {
      e.preventDefault();
    }
  };

  const groups = (Object.keys(ui.paletteGroups) as Group[]).map((g) => ({ g, list: filtered.filter((i) => i.group === g) })).filter((x) => x.list.length);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.16 }}
        >
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={hide} aria-hidden="true" />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={ui.paletteTitle}
            className="relative w-full max-w-[600px] overflow-hidden rounded-2xl border border-hairline bg-surface shadow-[var(--shadow-panel)]"
            initial={reduce ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center gap-3 border-b border-hairline px-4">
              <Search className="h-4 w-4 shrink-0 text-muted" strokeWidth={1.5} aria-hidden="true" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onInputKey}
                placeholder={ui.palettePlaceholder}
                aria-label={ui.palettePlaceholder}
                role="combobox"
                aria-expanded="true"
                aria-controls="cmd-list"
                aria-activedescendant={filtered[index] ? `cmd-${filtered[index].id}` : undefined}
                autoComplete="off"
                spellCheck={false}
                className="h-14 w-full bg-transparent text-[16px] text-text outline-none placeholder:text-muted"
              />
              <kbd className="keycap hidden sm:inline-flex">esc</kbd>
            </div>
            <ul id="cmd-list" role="listbox" aria-label={ui.paletteTitle} className="max-h-[min(60vh,440px)] overflow-y-auto p-2">
              {groups.length === 0 && <li className="px-3 py-8 text-center t-small text-muted">{ui.paletteEmpty}</li>}
              {groups.map(({ g, list }) => (
                <li key={g} role="presentation">
                  <p className="t-label px-3 pb-2 pt-3">{ui.paletteGroups[g]}</p>
                  <ul role="group" aria-label={ui.paletteGroups[g]}>
                    {list.map((item) => {
                      const i = filtered.indexOf(item);
                      const sel = i === index;
                      const Icon = item.icon;
                      return (
                        <li
                          key={item.id}
                          id={`cmd-${item.id}`}
                          role="option"
                          aria-selected={sel}
                          onMouseMove={() => setIndex(i)}
                          onClick={() => choose(item)}
                          className={`flex min-h-11 cursor-pointer items-center gap-3 rounded-lg px-3 py-2 ${sel ? "bg-hairline" : ""}`}
                        >
                          {item.app ? (
                            <AppIcon name={item.app} className="h-7 w-7" />
                          ) : (
                            <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center">
                              <Icon className={`h-4 w-4 ${sel ? "text-ember" : "text-muted"}`} strokeWidth={1.5} aria-hidden="true" />
                            </span>
                          )}
                          <span className="min-w-0 flex-1">
                            <span className="block t-small font-medium text-text">{item.label}</span>
                            <span className="block truncate text-[13px] text-muted">{item.hint}</span>
                          </span>
                          {item.keys && (
                            <span className="hidden shrink-0 gap-1 sm:flex" aria-hidden="true">
                              {item.keys.split(" ").map((k) => (
                                <kbd key={k} className="keycap">
                                  {k}
                                </kbd>
                              ))}
                            </span>
                          )}
                          {sel && <CornerDownLeft className="h-4 w-4 shrink-0 text-muted" strokeWidth={1.5} aria-hidden="true" />}
                        </li>
                      );
                    })}
                  </ul>
                </li>
              ))}
            </ul>
            <div className="hidden items-center gap-4 border-t border-hairline px-4 py-3 text-[12px] text-muted sm:flex">
              <span className="flex items-center gap-1.5"><kbd className="keycap">↑</kbd><kbd className="keycap">↓</kbd>{ui.paletteFooter.move}</span>
              <span className="flex items-center gap-1.5"><kbd className="keycap">↵</kbd>{ui.paletteFooter.open}</span>
              <span className="flex items-center gap-1.5"><kbd className="keycap">esc</kbd>{ui.paletteFooter.close}</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
