"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { closing, ui } from "@/content";
import { flyPlane } from "./PaperPlane";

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
    <button
      type="button"
      onClick={copy}
      aria-label={done ? ui.copied : ui.copyEmail}
      className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-hairline bg-surface text-muted transition-colors duration-200 hover:text-text"
    >
      {done ? <Check className="h-4 w-4 text-ember" strokeWidth={1.5} aria-hidden="true" /> : <Copy className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />}
      <span className="sr-only" aria-live="polite">
        {done ? ui.copied : ""}
      </span>
    </button>
  );
}
