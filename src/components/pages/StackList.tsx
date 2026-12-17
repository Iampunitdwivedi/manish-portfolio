import { Atom, Bot, CalendarDays, FileCode2, Gem, Github, Layers, Rocket, Slack, Sparkles, Triangle, type LucideIcon } from "lucide-react";
import { onePage as o } from "@/content";
import { ToneTile } from "../ui/ToneTile";

/** One fitting outline icon per tool. */
const ICON: Record<string, LucideIcon> = {
  Claude: Sparkles,
  Devin: Bot,
  Vercel: Triangle,
  GitHub: Github,
  "Next.js": Layers,
  React: Atom,
  TypeScript: FileCode2,
  Slack: Slack,
  Gem: Gem,
  Wellfound: Rocket,
  Calamari: CalendarDays,
};

/** The tools behind the work, in three groups (Build, Ship, Run), each with what I use it for. */
export function StackList() {
  return (
    <div className="grid gap-6 sm:grid-cols-3">
      {o.stack.groups.map((g) => (
        <div key={g.title}>
          <h3 className="tone-label">{g.title}</h3>
          <ul className="rows mt-2">
            {g.items.map((t) => (
              <li key={t.name} className="row">
                <ToneTile icon={ICON[t.name] ?? Sparkles} c="" />
                <span className="min-w-0 flex-1">
                  <span className="row-title">{t.name}</span>
                  <span className="row-sub">{t.note}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
