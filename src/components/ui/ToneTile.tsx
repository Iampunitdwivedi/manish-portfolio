import type { LucideIcon } from "lucide-react";

/** A soft tile in one colour with an icon in a deeper shade of it. Used where a page colour-codes its items. */
export function ToneTile({ icon: Icon, c, size = "md" }: { icon: LucideIcon; c: string; size?: "xs" | "sm" | "md" | "lg" }) {
  const box = size === "lg" ? "h-11 w-11" : size === "sm" ? "h-8 w-8" : size === "xs" ? "h-6 w-6" : "h-9 w-9";
  const glyph = size === "lg" ? "h-5 w-5" : size === "xs" ? "h-3.5 w-3.5" : "h-4 w-4";
  return (
    <span className={`tone-icon ${box}`} style={{ "--c": c } as React.CSSProperties} aria-hidden="true">
      <Icon className={glyph} strokeWidth={1.75} />
    </span>
  );
}
