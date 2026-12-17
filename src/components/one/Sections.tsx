import { ArrowUpRight, CornerDownRight, Mail, Sparkles, Users, Wrench, type LucideIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { closing, companyLogos, homeHero, journeyPage, kindWords, life, onePage as o, proof, site, ui, work } from "@/content";
import { mailto } from "@/lib/site";
import { CompanyWall } from "../home/CompanyWall";
import { CompanyIcon } from "../ui/CompanyIcon";
import { CopyEmail } from "../ui/CopyEmail";
import { PlaneTrail } from "../ui/PaperPlane";
import { BooleanPanel, CandidateBoard, PayrollPanel, SourcingPanel, TrialPanel, XRayPanel } from "../ui/Panels";
import { Carousel } from "./Carousel";
import { NowPill, OllieCard, PhotoCard, Rails } from "./Client";
import { ContactKeys } from "./ContactKeys";
import { Shot } from "./Shot";

/** A hand-drawn arrow for the handwritten notes. */
function Squiggle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 40" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M56 6 C40 4 22 10 12 30" />
      <path d="M6 22 L12 31 L21 26" />
    </svg>
  );
}

const external = (href: string) => /^https?:\/\//.test(href);
const linkedIn = closing.links.find((l) => l.id === "linkedin")!;

/** Section title (small serif) with an optional link on the right. */
function Head({ id, label, more }: { id: string; label: string; more?: { label: string; href: string } }) {
  return (
    <div className="mb-6 flex items-baseline justify-between gap-4">
      <h2 id={`${id}-title`} className="sec-title">
        {label}
      </h2>
      {more && (
        <Link href={more.href} className="inline-flex min-h-11 items-center text-[13px] text-muted transition-colors hover:text-text">
          {more.label}
        </Link>
      )}
    </div>
  );
}

/** Site chrome on every page: the dashed guides, the status pill and the side rails. */
export function SiteChrome() {
  return (
    <>
      <div className="guides" aria-hidden="true" />
      <NowPill />
      <Rails
        facts={homeHero.facts.map((f) => f.text)}
        links={[...closing.links.map((l) => ({ label: l.label, href: l.href })), { label: o.rails.email, href: mailto }]}
      />
    </>
  );
}

export function OneHero() {
  const ff = companyLogos[site.company];
  return (
    <section id="top" aria-labelledby="hero-title" className="col sec sec-hero">
      <div className="relative inline-block">
        <PhotoCard />
        <span className="hand-note hand-photo" aria-hidden="true">
          <Squiggle className="hand-arrow" />
          {o.hand.photo}
        </span>
        <span className="avail-badge">
          <span className="avail-dot" aria-hidden="true" />
          {o.rails.status}
        </span>
      </div>
      <h1 id="hero-title" className="hero-name mt-6">
        {site.name}
      </h1>
      <p className="body mt-3">
        {o.intro.im} <b>{site.role}</b> {o.intro.at}{" "}
        <a href="https://fireflies.ai" target="_blank" rel="noopener noreferrer" className="inline-chip">
          {ff && <span className="chip-logo" style={{ backgroundImage: `url(${ff.src})` }} aria-hidden="true" />}
          <b>{site.company}</b>
          <span className="sr-only">{ui.newTab}</span>
        </a>
        , {o.intro.since} <b className="marker">{o.intro.key}</b>
        {o.intro.rest}
      </p>
      <p className="body mt-3">{o.about.paragraphs[0]}</p>
      <p className="body mt-5">
        {o.intro.reach}{" "}
        <a href={mailto} className="u-link">
          {o.intro.email}
        </a>{" "}
        {o.intro.or}{" "}
        <a href={linkedIn.href} target="_blank" rel="noopener noreferrer" className="u-link">
          {linkedIn.label}
          <span className="sr-only">{ui.newTab}</span>
        </a>
        .
      </p>
    </section>
  );
}

const SHOTS: Record<string, () => React.ReactElement> = {
  board: () => <CandidateBoard live />,
  xray: XRayPanel,
  sourcing: SourcingPanel,
  boolean: BooleanPanel,
  trial: TrialPanel,
  payroll: PayrollPanel,
};

export function OneWork() {
  return (
    <section id="work" aria-labelledby="work-title" className="col sec">
      <Head id="work" label={o.work.label} more={{ label: o.work.seeAll.label, href: o.work.seeAll.href }} />
      <p className="body -mt-2 mb-6">{o.work.idea}</p>
      <Carousel label={o.work.label} hint={o.hand.work} className="work-row">
        {o.work.items.map((w, i) => {
          const Draw = SHOTS[w.shot];
          const out = external(w.href);
          const inner = (
            <>
              <span className={`work-tile grad-${(i % 6) + 1}`}>
                <span className="work-window">
                  <Shot>
                    <Draw />
                  </Shot>
                </span>
                <span className="work-chip">
                  {w.title}
                  {out && <ArrowUpRight className="h-3 w-3" aria-hidden="true" />}
                </span>
              </span>
              <span className="mt-2 block text-[14px] leading-snug text-muted">{w.outcome}</span>
            </>
          );
          return (
            <li key={w.title} className="work-item">
              {out ? (
                <a href={w.href} target="_blank" rel="noopener noreferrer" className="work-card">
                  {inner}
                  <span className="sr-only">{ui.newTab}</span>
                </a>
              ) : (
                <Link href={w.href} className="work-card">
                  {inner}
                </Link>
              )}
            </li>
          );
        })}
      </Carousel>
    </section>
  );
}

export function OneExperience() {
  return (
    <section id="about" aria-labelledby="about-title" className="col sec">
      <Head id="about" label={o.experience.label} more={o.experience.more} />
      <ul>
        {work.map((w) => (
          <li key={w.org} className="exp-row">
            <CompanyIcon org={w.org} />
            <span className="exp-text">
              <span className="font-medium text-text">{w.org}</span>
              <span className="exp-role-inline">{w.role}</span>
            </span>
            <span className="leader" aria-hidden="true" />
            <span className="shrink-0 tnum text-muted">{w.years.replace("Now", "Present")}</span>
          </li>
        ))}
      </ul>
      <p className="body mt-5">{o.about.paragraphs[1]}</p>
    </section>
  );
}

const INITIAL_BG = ["grad-1", "grad-4", "grad-5"];
const initials = (name: string) =>
  name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("");

export function OneProof() {
  return (
    <section id="proof" aria-labelledby="proof-title" className="col sec">
      <Head id="proof" label={o.proof.idea} />
      <ul className="stat-grid">
        {proof.items.map((p) => (
          <li key={p.label} className="stat">
            <p className="stat-value tnum">
              {p.value}
              {p.suffix}
            </p>
            <h3 className="mt-1 text-[15px] font-medium leading-snug text-text">{p.label}</h3>
            <p className="mt-1 text-[14px] leading-snug text-muted">{p.note}</p>
          </li>
        ))}
      </ul>
      <div className="mt-10">
        <Head id="kind" label={o.kind.label} more={o.kind.more} />
      </div>
      <Carousel label={kindWords.label} className="quote-row">
        {kindWords.items.map((q, i) => (
          <li key={q.name} className="quote-card">
            <figure className="flex h-full flex-col">
              <blockquote className="flex-1 text-[15px] leading-relaxed text-text">“{q.text}”</blockquote>
              <figcaption className="mt-4 flex items-center gap-2.5">
                <span className={`initials ${INITIAL_BG[i % 3]}`} aria-hidden="true">
                  {initials(q.name)}
                </span>
                <span className="min-w-0 text-[13px] leading-tight">
                  <span className="block font-medium text-text">{q.name}</span>
                  <span className="block truncate text-muted">{q.role}</span>
                </span>
              </figcaption>
              <p className="hand-thanks" aria-hidden="true">
                {o.hand.thanks.replace("{name}", q.name.split(" ")[0])}
              </p>
            </figure>
          </li>
        ))}
      </Carousel>
      <CompanyWall />
    </section>
  );
}

const NOTE_ICON: Record<string, LucideIcon> = { tool: Wrench, ops: Sparkles, hire: Users };

export function OneNotes() {
  // things I built or shipped; wins and roles already appear above, so they are left out here
  const notes = journeyPage.entries.filter((e) => e.kind === "tool" || e.kind === "ops" || e.kind === "hire").slice(0, o.notes.count);
  return (
    <section id="notes" aria-labelledby="notes-title" className="col sec">
      <Head id="notes" label={o.notes.label} more={o.notes.more} />
      <ol className="space-y-1">
        {notes.map((n, i) => {
          const Icon = NOTE_ICON[n.kind] ?? Wrench;
          return (
            <li key={n.title} className="note-row">
              <span className={`note-icon grad-${(i % 6) + 1}`} aria-hidden="true">
                <Icon className="h-4 w-4" />
              </span>
              <span className="min-w-0">
                <span className="block text-[13px] tnum text-muted">
                  {n.year} · {n.org}
                </span>
                <span className="block text-[15px] font-medium text-text">{n.title}</span>
                <span className="mt-0.5 block text-[14px] text-muted">{n.text}</span>
              </span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

/** A small mark for each tool: a glyph on its own colour. */
const TOOL_MARK: Record<string, { glyph: string; bg: string; fg?: string }> = {
  Claude: { glyph: "✳", bg: "#d97757" },
  Devin: { glyph: "D", bg: "#1f6feb" },
  Vercel: { glyph: "▲", bg: "#111113" },
  GitHub: { glyph: "GH", bg: "#24292f" },
  "Next.js": { glyph: "N", bg: "#000000" },
  React: { glyph: "⚛", bg: "#20232a", fg: "#61dafb" },
  TypeScript: { glyph: "TS", bg: "#3178c6" },
  Slack: { glyph: "#", bg: "#4a154b" },
  Gem: { glyph: "◆", bg: "#7c5cff" },
  Wellfound: { glyph: "W", bg: "#ec4a4a" },
  Calamari: { glyph: "C", bg: "#0e9f6e" },
};

export function OneStack() {
  return (
    <section id="stack" aria-labelledby="stack-title" className="col sec">
      <Head id="stack" label={o.stack.label} />
      <p className="body -mt-2 mb-5">{o.stack.idea}</p>
      <div className="grid gap-6 sm:grid-cols-3 sm:gap-4">
        {o.stack.groups.map((g) => (
          <div key={g.title}>
            <h3 className="corner-label mb-2">{g.title}</h3>
            <ul className="space-y-2">
              {g.items.map((t) => {
                const m = TOOL_MARK[t.name];
                return (
                  <li key={t.name} className="stack-item flex items-center gap-3">
                    <span className="tool-mark" style={{ background: m?.bg, color: m?.fg ?? "#fff", fontSize: m && m.glyph.length === 1 ? 16 : undefined }} aria-hidden="true">
                      {m?.glyph ?? t.name[0]}
                    </span>
                    <span className="min-w-0 leading-tight">
                      <span className="block text-[15px] font-medium text-text">{t.name}</span>
                      <span className="block text-[13px] text-muted">{t.note}</span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

const LIFE_EMOJI: Record<string, string> = { run: "🏃", bolt: "💪", ball: "🏀", music: "🎸", chef: "🍳", book: "📚", globe: "🌍" };

export function OneCorner() {
  return (
    <section aria-label={o.corner.life.label} className="col sec dot-grid">
      <div className="grid gap-3 sm:grid-cols-2">
        <OllieCard />
        <div className="corner-card">
          <span className="corner-art grad-5 text-[30px]" aria-hidden="true">
            <span className="wiggle -rotate-6">🏃</span>
            <span className="wiggle wiggle-2 rotate-6">🎸</span>
          </span>
          <span className="min-w-0">
            <span className="corner-label">{o.corner.life.label}</span>
            <span className="block text-[15px] font-medium text-text">{o.corner.life.title}</span>
            <ul className="mt-1.5 flex flex-wrap gap-1">
              {life.items.map((l) => (
                <li key={l.label} className="life-chip">
                  <span aria-hidden="true">{LIFE_EMOJI[l.icon] ?? "•"}</span> {l.label}
                </li>
              ))}
            </ul>
          </span>
        </div>
      </div>
    </section>
  );
}

export function OneContact() {
  const [a, b, c] = o.closing.lines;
  return (
    <section id="contact" aria-labelledby="contact-title" className="col sec">
      <p className="sticky-note" aria-hidden="true">
        {o.hand.sticky}
      </p>
      <h2 id="contact-title" className="big-cta">
        <span className="block">{a}</span>
        <span className="flex items-center gap-3">
          {b}
          <Image src="/avatar-face.jpg" alt="" width={160} height={112} className="big-cta-img" />
          {c}
        </span>
      </h2>
      <div className="flex items-end gap-2">
        <a href={mailto} className="big-cta-link">
          <CornerDownRight className="big-cta-arrow" aria-hidden="true" />
          {o.closing.cta}
        </a>
        <PlaneTrail />
      </div>
      <p className="body mt-6">{o.closing.note}</p>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <a href={mailto} className="u-link inline-flex min-h-12 items-center gap-2 text-[15px] font-medium">
          <Mail className="h-4 w-4" aria-hidden="true" />
          {closing.email}
        </a>
        <CopyEmail />
      </div>
      <span className="sr-only">
        <kbd>C</kbd> {o.contact.copyHint}
      </span>
      <p className="signature" aria-hidden="true">
        {o.hand.signature}
      </p>
      <ContactKeys />
    </section>
  );
}
