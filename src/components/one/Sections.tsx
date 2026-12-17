import { ArrowUpRight, Atom, Bot, CalendarDays, CornerDownRight, FileCode2, Gem, Github, Layers, Mail, Rocket, Slack, Sparkles, Triangle, type LucideIcon } from "lucide-react";
import Image from "next/image";
import { Fragment } from "react";
import Link from "next/link";
import { closing, companyLogos, kindWords, onePage as o, proof, site, ui, work } from "@/content";
import { mailto } from "@/lib/site";
import { CompanyWall } from "../home/CompanyWall";
import { CompanyIcon } from "../ui/CompanyIcon";
import { CopyEmail } from "../ui/CopyEmail";
import { ToneTile } from "../ui/ToneTile";
import { PlaneTrail } from "../ui/PaperPlane";
import { BooleanPanel, CandidateBoard, PayrollPanel, SourcingPanel, TrialPanel, XRayPanel } from "../ui/Panels";
import { Carousel } from "./Carousel";
import { NowPill, OllieCard, Rails } from "./Client";
import { PhotoStickers, ThrowPencil } from "./Playful";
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
      <h2 id={`${id}-title`} className="sec-title roll">
        <span className="roll-in">
          <span>{label}</span>
          <span aria-hidden="true">{label}</span>
        </span>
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
        facts={[]}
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
        <PhotoStickers />
        <span className="hand-note hand-photo" aria-hidden="true">
          <Squiggle className="hand-arrow" />
          {o.hand.photo}
        </span>
        <span className="avail-badge">
          <span className="avail-dot" aria-hidden="true" />
          {o.rails.status}
        </span>
      </div>
      <h1 id="hero-title" className="hero-name mt-6" aria-label={site.name}>
        {site.name.split(" ").map((w, i) => (
          <Fragment key={w}>
            {i > 0 && " "}
            <span className="word" style={{ "--i": i } as React.CSSProperties} aria-hidden="true">
              {w}
            </span>
          </Fragment>
        ))}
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

/** Each tool gets a fitting icon in its own colour. */
const TOOL_MARK: Record<string, { icon: LucideIcon; c: string }> = {
  Claude: { icon: Sparkles, c: "#d97757" },
  Devin: { icon: Bot, c: "#1f6feb" },
  Vercel: { icon: Triangle, c: "#52525b" },
  GitHub: { icon: Github, c: "#24292f" },
  "Next.js": { icon: Layers, c: "#3f3f46" },
  React: { icon: Atom, c: "#0891b2" },
  TypeScript: { icon: FileCode2, c: "#3178c6" },
  Slack: { icon: Slack, c: "#611f69" },
  Gem: { icon: Gem, c: "#7c5cff" },
  Wellfound: { icon: Rocket, c: "#ec4a4a" },
  Calamari: { icon: CalendarDays, c: "#0e9f6e" },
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
                const m = TOOL_MARK[t.name] ?? { icon: Sparkles, c: "#71717a" };
                return (
                  <li key={t.name} className="stack-item flex items-center gap-3">
                    <ToneTile icon={m.icon} c={m.c} />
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

/** Ollie on his own: every tap shows the next mood. My interests live on the Say hello page. */
export function OneCorner() {
  return (
    <section aria-label={o.corner.ollie.title} className="col sec dot-grid">
      <div className="corner-row">
        <OllieCard />
        <ThrowPencil />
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
