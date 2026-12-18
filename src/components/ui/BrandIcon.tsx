import { Bot, CalendarDays, Gem, Hash, Slack, type LucideIcon } from "lucide-react";
import { siClaude, siGithub, siNextdotjs, siReact, siTypescript, siVercel, siWellfound } from "simple-icons";

/** Official brand marks (simple-icons, CC0) for the tools I use, drawn in each brand's colour on a white tile. */
const MARKS: Record<string, { path: string; hex: string }> = {
  Claude: siClaude,
  Vercel: siVercel,
  GitHub: siGithub,
  "Next.js": siNextdotjs,
  React: siReact,
  TypeScript: siTypescript,
  Wellfound: siWellfound,
};
/** Tools with no mark in the set: an icon in the brand's colour instead. */
const FALLBACK: Record<string, [LucideIcon, string]> = {
  Slack: [Slack, "#4a154b"],
  Devin: [Bot, "#1f6feb"],
  Gem: [Gem, "#7c5cff"],
  Calamari: [CalendarDays, "#0e9f6e"],
};

export function BrandIcon({ name }: { name: string }) {
  const m = MARKS[name];
  if (m) {
    return (
      <span className="brand-tile" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="18" height="18" fill={`#${m.hex}`} className="brand-mark">
          <path d={m.path} />
        </svg>
      </span>
    );
  }
  const [Icon, c] = FALLBACK[name] ?? [Hash, "#5f5f68"];
  return (
    <span className="co-icon co-solid" style={{ "--c": c } as React.CSSProperties} aria-hidden="true">
      <Icon className="co-glyph" strokeWidth={2} />
    </span>
  );
}
