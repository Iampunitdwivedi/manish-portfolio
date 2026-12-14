import {
  AlarmClock,
  ArrowDown,
  BarChart3,
  Bot,
  CalendarDays,
  ClipboardCheck,
  DoorOpen,
  FileText,
  Handshake,
  HeartHandshake,
  Inbox,
  KeyRound,
  ListFilter,
  MessageSquare,
  MessageSquareHeart,
  MessagesSquare,
  ScrollText,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  Unlock,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import type { Metadata } from "next";
import { BlockTitle, PageHeader, UpNext } from "@/components/ui/PageParts";
import { ToneTile } from "@/components/ui/ToneTile";
import { approachPage as ap } from "@/content";

export const metadata: Metadata = { title: ap.crumb, description: ap.lead, alternates: { canonical: "/approach" } };

const tone = (c: string) => ({ "--c": c }) as React.CSSProperties;
type Look = { icon: LucideIcon; c: string };
const NEUTRAL: Look = { icon: Sparkles, c: "#8b919c" };

/** One icon and colour per rule, in the order the rules are listed in src/content.ts. */
const RULES: Look[] = [
  { icon: Search, c: "#0d9488" }, // source, don't outsource
  { icon: Handshake, c: "#2f6fec" }, // close without the founders
  { icon: Bot, c: "#e0901a" }, // automate before headcount
  { icon: MessageSquareHeart, c: "#f0642e" }, // feedback to every candidate
  { icon: Target, c: "#8b5cf6" }, // the bar doesn't flex
];

/** The bots keep the same category colours as the Built page: amber automation, blue recruiting, violet people ops. */
const BOTS: Look[] = [
  { icon: ListFilter, c: "#e0901a" },
  { icon: Inbox, c: "#e0901a" },
  { icon: MessageSquare, c: "#2f6fec" },
  { icon: FileText, c: "#e0901a" },
  { icon: ClipboardCheck, c: "#2f6fec" },
  { icon: CalendarDays, c: "#8b5cf6" },
];

/** One icon and colour per working habit. */
const HOW: Look[] = [
  { icon: MessagesSquare, c: "#0284c7" }, // over-communicate
  { icon: ShieldCheck, c: "#2f6fec" }, // clear, honest, disciplined
  { icon: HeartHandshake, c: "#e11d48" }, // grounded and empathetic
  { icon: BarChart3, c: "#16a34a" }, // results and numbers
  { icon: KeyRound, c: "#e0901a" }, // ownership
  { icon: Unlock, c: "#0d9488" }, // no micromanagement
  { icon: Sparkles, c: "#8b5cf6" }, // no task is small
  { icon: AlarmClock, c: "#f0642e" }, // flag early
  { icon: DoorOpen, c: "#6366f1" }, // open door
];

export default function ApproachPage() {
  const stats: { href: string; icon: LucideIcon; c: string; n: number; label: string }[] = [
    { href: "#rules", icon: ScrollText, c: "#f0642e", n: ap.rules.length, label: ap.statRules },
    { href: "#bots", icon: Workflow, c: "#e0901a", n: ap.bots.length, label: ap.statBots },
    { href: "#how", icon: HeartHandshake, c: "#8b5cf6", n: ap.how.length, label: ap.statHow },
  ];

  return (
    <main id="main" tabIndex={-1} data-mood="plum" className="outline-none">
      <PageHeader crumb={ap.crumb} title={ap.title} lead={ap.lead} />

      <section aria-label={ap.statsLabel} className="container-x pb-10 md:pb-12">
        <ul className="grid gap-3 sm:grid-cols-3">
          {stats.map((s, i) => (
            <li key={s.href} className="reveal" style={{ "--i": i } as React.CSSProperties}>
              <a href={s.href} className="card lift press tone-top group flex h-full items-center gap-4 p-4!" style={tone(s.c)}>
                <ToneTile icon={s.icon} c={s.c} size="lg" />
                <span className="min-w-0 flex-1">
                  <span className="block text-[26px] font-semibold leading-none tracking-[-0.03em] text-text tnum">{s.n}</span>
                  <span className="mt-1 block t-small leading-snug text-muted">{s.label}</span>
                </span>
                <ArrowDown className="h-4 w-4 shrink-0 text-muted transition-transform duration-200 group-hover:translate-y-0.5" strokeWidth={1.5} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section id="rules" aria-label={ap.title} className="container-x scroll-mt-24 border-t border-hairline py-12 md:py-16">
        <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-6">
          {ap.rules.map((r, i) => {
            const m = RULES[i] ?? NEUTRAL;
            return (
              <li
                key={r.title}
                className={`reveal card tone-top tone-glow flex h-full flex-col ${i < 3 ? "lg:col-span-2" : "lg:col-span-3"} ${i === 4 ? "md:col-span-2 lg:col-span-3" : ""}`}
                style={{ ...tone(m.c), "--i": i } as React.CSSProperties}
              >
                <div className="flex items-start justify-between gap-3">
                  <ToneTile icon={m.icon} c={m.c} size="lg" />
                  <span className="tone-number tnum" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h2 className="mt-5 text-[19px] font-semibold leading-snug tracking-[-0.02em] text-text">{r.title}</h2>
                <p className="mt-2 t-small text-muted">{r.text}</p>
              </li>
            );
          })}
        </ol>
      </section>

      <section aria-labelledby="bots" className="container-x scroll-mt-24 border-t border-hairline py-12 md:py-16">
        <BlockTitle id="bots" title={ap.botsTitle} lead={ap.botsLead} />
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {ap.bots.map((b, i) => {
            const m = BOTS[i] ?? NEUTRAL;
            return (
              <li key={b.title} className="reveal card tone-top flex h-full flex-col p-5!" style={{ ...tone(m.c), "--i": i % 3 } as React.CSSProperties}>
                <div className="flex items-start justify-between gap-3">
                  <ToneTile icon={m.icon} c={m.c} />
                  <span className="tone-pill">{b.category}</span>
                </div>
                <h3 className="mt-4 text-[16px] font-semibold tracking-[-0.015em] text-text">{b.title}</h3>
                <p className="mt-1 t-small text-muted">{b.text}</p>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="how" className="container-x scroll-mt-24 border-t border-hairline py-12 md:py-16">
        <BlockTitle id="how" title={ap.howTitle} lead={ap.howLead} />
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {ap.how.map((h, i) => {
            const m = HOW[i] ?? NEUTRAL;
            return (
              <li key={h.title} className="reveal flex items-start gap-3 rounded-xl border border-hairline bg-surface p-4" style={{ ...tone(m.c), "--i": i % 3 } as React.CSSProperties}>
                <ToneTile icon={m.icon} c={m.c} size="sm" />
                <div className="min-w-0">
                  <h3 className="text-[15px] font-semibold tracking-[-0.01em] text-text">{h.title}</h3>
                  <p className="mt-0.5 t-small text-muted">{h.text}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <UpNext from="/approach" />
    </main>
  );
}
