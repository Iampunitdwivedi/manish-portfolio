"use client";

import { Check, Copy, Mail } from "lucide-react";
import { useEffect, useState } from "react";
import { closing, helloPage as hp } from "@/content";
import { ToneTile } from "../ui/ToneTile";

const EMAIL = "#ff6a55";
const DONE = "#16a34a";

/** The email as one big copy button. Pressing C anywhere on the page copies it too. */
export function BigEmail() {
  const [done, setDone] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(closing.email);
      setDone(true);
      window.setTimeout(() => setDone(false), 2000);
    } catch {
      window.location.href = `mailto:${closing.email}`;
    }
  };
  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.metaKey || e.ctrlKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
      if (e.key.toLowerCase() === "c" && !document.querySelector("[role=dialog]")) copy();
    };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  });
  return (
    <button
      type="button"
      onClick={copy}
      aria-keyshortcuts="C"
      className="card lift spotlight tone-top tone-glow group flex w-full items-center gap-4 text-left"
      style={{ "--c": EMAIL } as React.CSSProperties}
    >
      <span className="max-sm:hidden">
        <ToneTile icon={Mail} c={EMAIL} size="lg" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="tone-label block">{hp.emailLabel}</span>
        {/* if it must wrap on a narrow phone, it wraps at the @, never mid-word */}
        <span className="mt-1 block break-words text-[18px] font-semibold tracking-[-0.02em] text-text sm:text-[24px] md:text-[32px]">
          {closing.email.split("@")[0]}
          <wbr />@{closing.email.split("@")[1]}
        </span>
        <span className="mt-2 flex items-center gap-2 t-small text-muted" aria-live="polite">
          {done ? (
            hp.copied
          ) : (
            <>
              <kbd className="keycap">C</kbd> {hp.copyHint}
            </>
          )}
        </span>
      </span>
      {done ? <ToneTile icon={Check} c={DONE} /> : <ToneTile icon={Copy} c={EMAIL} />}
    </button>
  );
}
