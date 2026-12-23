import type { LucideIcon } from "lucide-react";

/** A friendly palette: a tile without its own colour gets one from here, picked from the icon's name so it never changes. */
const PALETTE = ["#2f6fec", "#0d9488", "#8b5cf6", "#e0901a", "#db2777", "#16a34a", "#0284c7", "#d2361f"];
const pick = (name: string) => PALETTE[[...name].reduce((n, ch) => n + ch.charCodeAt(0), 0) % PALETTE.length];

/** A 36px icon tile: the icon in its colour on a soft tint of it. */
export function ToneTile({ icon: Icon, c, size = "md" }: { icon: LucideIcon; c: string; size?: "xs" | "sm" | "md" | "lg" }) {
  const box = size === "xs" ? "h-6 w-6" : "h-9 w-9";
  const colour = c || pick(Icon.displayName ?? Icon.name ?? "icon");
  return (
    <span className={`tone-icon ${box}`} style={{ "--c": colour } as React.CSSProperties} aria-hidden="true">
      <Icon strokeWidth={1.75} />
    </span>
  );
}
