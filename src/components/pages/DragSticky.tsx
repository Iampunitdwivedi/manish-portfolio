"use client";

import { useRef, useState } from "react";

/** The board's sticky note: drag it anywhere on the table (it stays inside the board). */
export function DragSticky({ text }: { text: string }) {
  const [off, setOff] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const d = useRef<{ sx: number; sy: number; ox: number; oy: number; bounds: DOMRect; me: DOMRect } | null>(null);

  const down = (e: React.PointerEvent<HTMLDivElement>) => {
    const board = e.currentTarget.parentElement?.getBoundingClientRect();
    if (!board) return;
    d.current = { sx: e.clientX, sy: e.clientY, ox: off.x, oy: off.y, bounds: board, me: e.currentTarget.getBoundingClientRect() };
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
  };
  const move = (e: React.PointerEvent) => {
    const s = d.current;
    if (!s) return;
    let dx = e.clientX - s.sx;
    let dy = e.clientY - s.sy;
    // keep the note on the table
    dx = Math.max(s.bounds.left - s.me.left, Math.min(s.bounds.right - s.me.right, dx));
    dy = Math.max(s.bounds.top - s.me.top, Math.min(s.bounds.bottom - s.me.bottom, dy));
    setOff({ x: s.ox + dx, y: s.oy + dy });
  };
  const up = () => {
    d.current = null;
    setDragging(false);
  };

  return (
    <div
      className={`sticky-note board-sticky drag-sticky ${dragging ? "is-dragging" : ""}`}
      style={{ translate: `${off.x}px ${off.y}px` }}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
      aria-hidden="true"
    >
      {text}
    </div>
  );
}
