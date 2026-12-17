import type { LucideIcon } from "lucide-react";

/** A neutral 32px icon tile. The colour passed in is kept as a hook only; nothing on the site is colour-coded. */
export function ToneTile({ icon: Icon, c, size = "md" }: { icon: LucideIcon; c: string; size?: "xs" | "sm" | "md" | "lg" }) {
  // one size everywhere (32px), except the tiny legend tile
  const box = size === "xs" ? "h-6 w-6" : "h-8 w-8";
  const glyph = size === "xs" ? "h-3.5 w-3.5" : "h-4 w-4";
  return (
    <span className={`tone-icon ${box}`} style={{ "--c": c } as React.CSSProperties} aria-hidden="true">
      <Icon className={glyph} strokeWidth={1.75} />
    </span>
  );
}
