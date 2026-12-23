import type { PointerEvent } from "react";

/** Moves a `.lit-card`'s light to the pointer. */
export function followPointer(e: PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
}

/** How long a tap keeps a card lit on a phone. */
export const TAP_MS = 2600;
