"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { closing, ui } from "@/content";
import { flyPlane } from "./PaperPlane";

/** My address as a button: click anywhere on it, or press C, to copy. */
export function CopyEmail() {
  const [done, setDone] = useState(false);
  const copy = async (e: React.MouseEvent<HTMLButtonElement>) => {
    const from = e.currentTarget;
    try {
      await navigator.clipboard.writeText(closing.email);
      setDone(true);
      flyPlane(from);
      window.setTimeout(() => setDone(false), 1800);
    } catch {
      window.location.href = `mailto:${closing.email}`;
    }
  };
  return (
    <button type="button" onClick={copy} aria-label={done ? ui.copied : `${ui.copyEmail}: ${closing.email}`} aria-keyshortcuts="C" className="copy-email">
      <span className="copy-email-text">{done ? ui.copied : closing.email}</span>
      <kbd className="keycap" aria-hidden="true">
        C
      </kbd>
      {done ? <Check className="h-4 w-4 shrink-0 text-ember" aria-hidden="true" /> : <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />}
      <span className="sr-only" aria-live="polite">
        {done ? ui.copied : ""}
      </span>
    </button>
  );
}
