import {
  ArrowDown,
  CheckCheck,
  ClipboardCheck,
  Crown,
  HeartHandshake,
  MessageCircleHeart,
  MessagesSquare,
  Mountain,
  Send,
  ShieldCheck,
  Smile,
  Sparkles,
  Target,
  BadgeCheck,
  BarChart3,
  BatteryCharging,
  BookOpen,
  Code2,
  Compass,
  Flame,
  Footprints,
  GraduationCap,
  Handshake,
  Lightbulb,
  Medal,
  Megaphone,
  Quote,
  Rocket,
  Star,
  Trophy,
  TrendingUp,
  UserSearch,
  Users,
  Zap,
} from "lucide-react";
import { praisePage as pp, recognition, recommendations } from "@/content";

/** One icon per award and certification, named in src/content.ts. */
const ICONS = {
  flame: Flame,
  zap: Zap,
  rocket: Rocket,
  trending: TrendingUp,
  battery: BatteryCharging,
  handshake: Handshake,
  bulb: Lightbulb,
  star: Star,
  run: Footprints,
  medal: Medal,
  trophy: Trophy,
  cap: GraduationCap,
  users: Users,
  megaphone: Megaphone,
  chart: BarChart3,
  code: Code2,
  badge: BadgeCheck,
  search: UserSearch,
  compass: Compass,
  book: BookOpen,
  quote: Quote,
  // recommendation themes
  shield: ShieldCheck,
  crown: Crown,
  sparkles: Sparkles,
  clipboard: ClipboardCheck,
  heart: HeartHandshake,
  target: Target,
  messages: MessagesSquare,
  mountain: Mountain,
  checks: CheckCheck,
  smile: Smile,
  send: Send,
  care: MessageCircleHeart,
} as const;

/** Each icon has its own colour, so an award, a certificate or a quote can be told apart at a glance. */
export const TONES: Record<string, string> = {
  flame: "#f0642e",
  zap: "#e0a100",
  rocket: "#8b5cf6",
  trending: "#16a34a",
  battery: "#0d9f9a",
  handshake: "#2f6fec",
  bulb: "#d99a00",
  star: "#e8a317",
  run: "#e0457b",
  medal: "#c8691c",
  trophy: "#df8a12",
  cap: "#6366f1",
  book: "#0d9488",
  quote: "#ff6a55",
};

/** Recommendation themes: the icon and colour for each tag. The tag's words are in src/content.ts. */
export const THEMES: Record<string, { icon: string; c: string }> = {
  trust: { icon: "shield", c: "#2f6fec" },
  leadership: { icon: "crown", c: "#8b5cf6" },
  beyond: { icon: "sparkles", c: "#db2777" },
  prep: { icon: "clipboard", c: "#0891b2" },
  empathy: { icon: "heart", c: "#e11d48" },
  fit: { icon: "target", c: "#16a34a" },
  communication: { icon: "messages", c: "#0284c7" },
  grit: { icon: "mountain", c: "#ea580c" },
  followThrough: { icon: "checks", c: "#ca8a04" },
  humble: { icon: "smile", c: "#d97706" },
  easy: { icon: "send", c: "#6366f1" },
  care: { icon: "care", c: "#0d9488" },
};

/** A tinted icon tile. The colour comes from `color`, else from the icon's own tone. */
export function IconTile({ name, color, size = "md", className = "" }: { name: string; color?: string; i?: number; size?: "sm" | "md" | "lg"; className?: string }) {
  const Icon = ICONS[name as keyof typeof ICONS] ?? Medal;
  const box = size === "lg" ? "h-11 w-11" : size === "sm" ? "h-8 w-8" : "h-9 w-9";
  const c = color ?? TONES[name];
  return (
    <span className={`praise-icon ${box} ${className}`} style={c ? ({ "--c": c } as React.CSSProperties) : undefined} aria-hidden="true">
      <Icon className={size === "lg" ? "h-5 w-5" : "h-4 w-4"} strokeWidth={1.75} />
    </span>
  );
}

type Award = (typeof recognition.awards)[number];
const isSchool = (a: Award) => pp.schoolOrgs.includes(a.org);
const isFeatured = (a: Award) => "featured" in a && a.featured;
const isQuote = (t: string) => t.startsWith("“");

/** At a glance: four counts taken from the content, each a link down to its section. */
export function PraiseStats() {
  const featured = recognition.awards.filter(isFeatured);
  const stats = [
    { href: "#awards", icon: "trophy", n: featured.length, label: pp.statAwards },
    { href: "#quotes", icon: "quote", n: recommendations.items.length, label: pp.statQuotes },
    { href: "#certs", icon: "cap", n: recognition.certifications.length, label: pp.statCerts },
    { href: "#more-wins", icon: "medal", n: recognition.awards.length - featured.length, label: pp.statWins },
  ];
  return (
    <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {stats.map((s, i) => (
        <li key={s.href} className="reveal" style={{ "--i": i } as React.CSSProperties}>
          {/* phones: icon above the number; wider screens: icon beside it, with a down arrow */}
          <a href={s.href} className="card lift press group flex h-full flex-col items-start gap-3 p-4! sm:flex-row sm:items-center">
            <IconTile name={s.icon} size="lg" />
            <span className="min-w-0 flex-1">
              <span className="block text-[26px] font-semibold leading-none tracking-[-0.03em] text-text tnum">{s.n}</span>
              <span className="mt-1 block t-small leading-snug text-muted">{s.label}</span>
            </span>
            <ArrowDown className="h-4 w-4 shrink-0 text-muted transition-transform duration-200 group-hover:translate-y-0.5 max-sm:hidden" strokeWidth={1.5} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Awards: five even cards for the Fireflies.ai shelf plus a summary tile, then earlier wins in two panels. */
export function Awards() {
  const featured = recognition.awards.filter(isFeatured);
  const rest = recognition.awards.filter((a) => !isFeatured(a));
  const work = rest.filter((a) => !isSchool(a));
  const school = rest.filter(isSchool);

  return (
    <>
      <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {featured.map((a, i) => (
          <li key={a.title + a.date} className="reveal card award-card tone-top group flex flex-col" style={{ "--i": i, "--c": TONES[a.icon] } as React.CSSProperties}>
            <div className="flex items-start justify-between gap-3">
              <IconTile name={a.icon} size="lg" />
              <span className="tone-pill tnum">{a.date}</span>
            </div>
            <p className="tone-label mt-5">{a.org}</p>
            <h3 className="mt-1 text-[19px] font-semibold tracking-[-0.02em] text-text">{a.title}</h3>
            <p className={`mt-2 t-small ${isQuote(a.text) ? "text-text" : "text-muted"}`}>{a.text}</p>
          </li>
        ))}
        <li className="reveal card award-stat tone-top tone-glow flex flex-col justify-between" style={{ "--i": featured.length, "--c": TONES.trophy } as React.CSSProperties}>
          <div className="flex items-center gap-2">
            <IconTile name="trophy" size="sm" />
            <p className="tone-label">{pp.awardsTitle}</p>
          </div>
          {/* the five awards in order, 2021 to 2025: each icon pops in once */}
          <ol className="mt-5 flex gap-2" aria-label={pp.shelfRowLabel}>
            {[...featured].reverse().map((a, k) => (
              <li key={a.date} className="shelf-mini flex flex-col items-center gap-1" style={{ "--k": k } as React.CSSProperties}>
                <IconTile name={a.icon} size="sm" />
                <span className="font-mono text-[11px] text-muted tnum">{a.date.slice(-4)}</span>
                <span className="sr-only">{a.title}</span>
              </li>
            ))}
          </ol>
          <div className="mt-5">
            <p className="text-[56px] font-semibold leading-none tracking-[-0.04em] text-text">{pp.shelfStat}</p>
            <p className="mt-2 text-text">{pp.shelfStatLabel}</p>
            <p className="mt-1 t-small text-muted">{pp.shelfStatText}</p>
          </div>
        </li>
      </ul>

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        {[
          { title: pp.awardsWorkTitle, list: work, icon: "trending", c: "#2f6fec" },
          { title: pp.awardsSchoolTitle, list: school, icon: "cap", c: "#6366f1" },
        ].map((g, gi) => (
          <div
            key={g.title}
            id={gi === 0 ? "more-wins" : undefined}
            className="reveal card scroll-mt-24 self-start overflow-hidden p-0!"
            style={{ "--c": g.c } as React.CSSProperties}
          >
            <div className="tone-head flex items-center gap-3 border-b border-hairline px-4 py-3">
              <IconTile name={g.icon} color={g.c} size="sm" />
              <h3 className="flex-1 text-[15px] font-semibold tracking-[-0.01em] text-text">{g.title}</h3>
              <span className="tone-pill tnum">{g.list.length}</span>
            </div>
            <ul className="divide-y divide-hairline">
              {g.list.map((a) => (
                <li key={a.title} className="group flex items-start gap-3 p-4" style={{ "--c": TONES[a.icon] ?? g.c } as React.CSSProperties}>
                  <IconTile name={a.icon} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="font-semibold tracking-[-0.01em] text-text">{a.title}</p>
                      <span className="tone-pill shrink-0 tnum">{a.date}</span>
                    </div>
                    <p className="t-small text-muted">{a.org}</p>
                    <p className="mt-1 t-small text-muted">{a.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </>
  );
}

/** Certifications as tiles: a topic icon, the course, the issuer and the year. Then the publication. */
export function Certifications() {
  return (
    <>
      <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {recognition.certifications.map((c, i) => (
          <li key={c.title} className="reveal card tone-top group flex flex-col p-4!" style={{ "--i": i % 4, "--c": c.color } as React.CSSProperties}>
            <div className="flex items-start justify-between gap-3">
              <IconTile name={c.icon} color={c.color} />
              <span className="tone-pill tnum">{c.date}</span>
            </div>
            <p className="mt-4 text-[15px] font-semibold leading-snug tracking-[-0.01em] text-text">{c.title}</p>
            <p className="mt-auto flex items-center gap-1.5 pt-1 t-small text-muted">
              <span className="issuer-mark" aria-hidden="true">
                {c.mark}
              </span>
              <span className="sr-only">{pp.verified} </span>
              {c.issuer}
              <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-[#1fae6a]" strokeWidth={1.75} aria-hidden="true" />
            </p>
          </li>
        ))}
      </ul>
      <div className="reveal card tone-top group mt-3 flex items-center gap-4 p-4!" style={{ "--c": TONES.book } as React.CSSProperties}>
        <IconTile name="book" size="lg" />
        <div className="min-w-0">
          <p className="tone-label">{pp.publicationLabel}</p>
          <p className="mt-0.5 font-semibold tracking-[-0.01em] text-text">{recognition.publication.title}</p>
          <p className="t-small text-muted">{recognition.publication.text}</p>
        </div>
      </div>
    </>
  );
}
