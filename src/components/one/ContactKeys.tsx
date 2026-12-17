"use client";

import { useEffect, useRef, useState } from "react";
import { closing, onePage } from "@/content";
import { flyPlane } from "../ui/PaperPlane";

/** Press C anywhere on the home page to copy my email; a small toast says it worked. Skips typing and the menu's g-keys. */
export function ContactKeys() {
  const [shown, setShown] = useState(false);
  const lastG = useRef(0);
  useEffect(() => {
    let timer = 0;
    const onKey = async (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      const k = e.key.toLowerCase();
      if (k === "g") {
        lastG.current = Date.now();
        return;
      }
      if (k !== "c" || Date.now() - lastG.current < 1200 || document.querySelector("[role=dialog]")) return;
      try {
        await navigator.clipboard.writeText(closing.email);
        setShown(true);
        flyPlane(document.querySelector("#contact-title"));
        window.clearTimeout(timer);
        timer = window.setTimeout(() => setShown(false), 1800);
      } catch {}
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(timer);
    };
  }, []);
  return (
    <p role="status" aria-live="polite" className={shown ? "toast" : "sr-only"}>
      {shown ? onePage.contact.copied : ""}
    </p>
  );
}
