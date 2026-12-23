"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { ui } from "@/content";
import { currentTheme, setTheme } from "@/lib/site";

export function ThemeToggle() {
  const [theme, setLocal] = useState<"dark" | "light">("dark");

  useEffect(() => {
    setLocal(currentTheme());
    const on = (e: Event) => setLocal((e as CustomEvent).detail);
    window.addEventListener("themechange", on);
    return () => window.removeEventListener("themechange", on);
  }, []);

  const next = theme === "dark" ? "light" : "dark";
  return (
    <button
      type="button"
      onClick={() => setTheme(next)}
      aria-label={next === "light" ? ui.themeToLight : ui.themeToDark}
      className="theme-btn inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-muted transition-colors duration-200 hover:text-text"
    >
      <Sun className="theme-sun h-[18px] w-[18px]" strokeWidth={1.5} aria-hidden="true" />
      <Moon className="theme-moon h-[18px] w-[18px]" strokeWidth={1.5} aria-hidden="true" />
    </button>
  );
}
