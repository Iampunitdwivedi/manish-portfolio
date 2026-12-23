"use client";

import { ArrowUpRight } from "lucide-react";
import { onePage as o } from "@/content";
import { mailto } from "@/lib/site";
import { CopyEmail } from "../ui/CopyEmail";
import { Owl } from "../ui/Owl";
import { followPointer } from "./glow";

/** The closing card: one line, one button, and my address to copy. Ollie sits on its top edge and watches the cursor. */
export function ContactCard() {
  return (
    <div className="contact-card lit-card" onPointerEnter={followPointer} onPointerMove={followPointer}>
      <span className="contact-ollie" aria-hidden="true">
        <Owl mood="happy" className="h-14 w-14" />
      </span>
      <h2 id="contact-title" className="contact-title">
        {o.closing.title}
      </h2>
      <p className="contact-note">{o.closing.note}</p>
      <div className="contact-actions">
        <a href={mailto} className="btn-cta contact-btn">
          {o.closing.cta}
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
        <CopyEmail />
      </div>
    </div>
  );
}
