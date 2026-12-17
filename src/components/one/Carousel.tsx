"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { carousel } from "@/content";

/**
 * A sideways row with a clean partial next card and two visible arrows. Cards snap to the start, so no card
 * is ever cut through its text on the left; the right edge fades out instead of slicing a word.
 */
export function Carousel({ label, hint, className, children }: { label: string; hint?: string; className: string; children: React.ReactNode }) {
  const ref = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 });
  }, []);

  useEffect(() => {
    update();
    const el = ref.current;
    el?.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el?.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const go = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    const card = el.querySelector("li");
    const step = card ? card.getBoundingClientRect().width + 12 : el.clientWidth * 0.8;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * step, behavior: smooth ? "smooth" : "auto" });
  };

  return (
    <div className={`carousel ${edge.end ? "at-end" : ""}`}>
      <ul ref={ref} tabIndex={0} aria-label={label} className={className}>
        {children}
      </ul>
      <div className="carousel-nav">
        {hint && <span className="carousel-hint">{hint}</span>}
        <button type="button" onClick={() => go(-1)} disabled={edge.start} aria-label={`${carousel.prev}: ${label}`} className="carousel-btn">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        </button>
        <button type="button" onClick={() => go(1)} disabled={edge.end} aria-label={`${carousel.next}: ${label}`} className="carousel-btn">
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
