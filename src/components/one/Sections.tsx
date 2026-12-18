import { ArrowUpRight, Mail } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { builtPage as bp, closing, journeyPage as jp, journeyPreview, kindWords, onePage as o, proof, site, ui, work } from "@/content";
import { colorAt } from "@/lib/palette";
import { mailto } from "@/lib/site";
import { CompanyIcon } from "../ui/CompanyIcon";
import { CopyEmail } from "../ui/CopyEmail";
import { Owl } from "../ui/Owl";
import { CountUp } from "../ui/CountUp";
import { CandidateBoard, SourcingPanel, XRayPanel } from "../ui/Panels";
import { NowPill, Rails } from "./Client";
import { ContactKeys } from "./ContactKeys";
import { Shot } from "./Shot";

const external = (href: string) => /^https?:\/\//.test(href);

/** Section title (Newsreader 20px) with an optional link on the right. */
function Head({ id, label, more }: { id: string; label: string; more?: { label: string; href: string } }) {
  return (
    <div className="mb-6 flex items-baseline justify-between gap-4">
      <h2 id={`${id}-title`} className="sec-title">
        {label}
      </h2>
      {more && (
        <Link href={more.href} className="row-link">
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
      <Rails facts={[]} links={[...closing.links.map((l) => ({ label: l.label, href: l.href })), { label: o.rails.email, href: mailto }]} />
    </>
  );
}

export function OneHero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="col sec sec-hero">
      <div className="relative inline-block">
        <span className="avatar-card">
          <Image src="/avatar-face.jpg" alt={o.photo.alt} width={192} height={192} loading="eager" className="h-full w-full object-cover" />
        </span>
        <span className="hello-bubble" aria-hidden="true">
          {o.hello}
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
        <a href="https://fireflies.ai" target="_blank" rel="noopener noreferrer" className="u-link">
          {site.company}
          <span className="sr-only">{ui.newTab}</span>
        </a>
        , {o.intro.since} <b>{o.intro.key}</b>
        {o.intro.rest}
      </p>
      <p className="body mt-3">{o.about.paragraphs[0]}</p>
      <ul className="hero-counts">
        {[
          { n: work.length, label: o.counts.companies },
          { n: jp.teams.length, label: o.counts.teams },
          { n: parseInt(journeyPreview.reachStat, 10), suffix: journeyPreview.reachStat.replace(/\d+/, ""), label: o.counts.countries },
          { n: bp.live.length + bp.featured.length + bp.more.length, label: o.counts.tools },
        ].map((c) => (
          <li key={c.label}>
            <span className="hero-count-n">
              <CountUp to={c.n} suffix={c.suffix} />
            </span>
            <span className="row-sub">{c.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

const SHOTS: Record<string, () => React.ReactElement> = { board: () => <CandidateBoard live />, xray: XRayPanel, sourcing: SourcingPanel };
const categoryOf = (title: string) => [...bp.live, ...bp.featured, ...bp.more].find((t) => t.title === title)?.category;

/** Three tools as a preview: a picture, the name and its category. Built describes them. */
export function OneWork() {
  const items = o.work.items.filter((w) => SHOTS[w.shot]).slice(0, 3);
  return (
    <section id="work" aria-labelledby="work-title" className="col sec">
      <Head id="work" label={o.work.label} more={{ label: o.work.seeAll.label, href: o.work.seeAll.href }} />
      <ul className="work-grid">
        {items.map((w, i) => {
          const Draw = SHOTS[w.shot];
          const inner = (
            <>
              <span className={`work-tile grad-${i + 1}`}>
                <span className="work-window">
                  <Shot>
                    <Draw />
                  </Shot>
                </span>
              </span>
              <span className="mt-3 flex items-center gap-1 row-title">
                {w.title}
                {external(w.href) && <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />}
              </span>
              <span className="row-sub">{categoryOf(w.title)}</span>
            </>
          );
          return (
            <li key={w.title}>
              {external(w.href) ? (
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
      </ul>
    </section>
  );
}

/** Every company on one line each: icon, company, role and years. Journey has the detail. */
export function OneExperience() {
  return (
    <section id="about" aria-labelledby="about-title" className="col sec">
      <Head id="about" label={o.experience.label} more={o.experience.more} />
      <ul className="rows">
        {work.map((w, i) => (
          <li key={w.org} className="row stagger" style={{ "--i": i } as React.CSSProperties}>
            <CompanyIcon org={w.org} />
            <span className="min-w-0 flex-1">
              <span className="row-title">{w.org}</span>
              <span className="row-sub">{w.role}</span>
            </span>
            <span className="row-meta tnum">{w.years.replace("Now", "Present")}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

const initials = (name: string) =>
  name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("");

/** Three numbers with their sources, three quotes, and the teams I've hired for, as plain names. */
export function OneProof() {
  return (
    <section id="proof" aria-labelledby="proof-title" className="col sec">
      <Head id="proof" label={o.proof.idea} />
      <ul className="stat-grid">
        {proof.items.map((p) => (
          <li key={p.label} className="stat">
            <p className="stat-value tnum">
              <CountUp to={p.value} suffix={p.suffix} />
            </p>
            <h3 className="row-title">{p.label}</h3>
          </li>
        ))}
      </ul>

      {/* offer acceptance, year by year: one small bar chart, said once */}
      <figure className="history">
        <figcaption className="row-sub">{proof.history.label}</figcaption>
        <ol className="history-bars">
          {proof.history.points.map((pt) => (
            <li key={pt.year}>
              <span className="history-value tnum">{pt.value}%</span>
              <span className="history-bar" style={{ height: `${(pt.value - 40) * 1.4}px` }} aria-hidden="true" />
              <span className="history-year tnum">{pt.year}</span>
            </li>
          ))}
        </ol>
      </figure>

      <div className="mt-12">
        <Head id="kind" label={o.kind.label} more={o.kind.more} />
      </div>
      <ul className="rows">
        {kindWords.items.slice(0, 3).map((q, i) => (
          <li key={q.name} className="row row-top">
            <span className="initials avatar-c" style={{ "--c": colorAt(i + 1) } as React.CSSProperties} aria-hidden="true">
              {initials(q.name)}
            </span>
            <figure className="min-w-0 flex-1">
              <blockquote className="text-[15px] leading-relaxed text-text">“{q.text}”</blockquote>
              <figcaption className="row-sub mt-1">
                {q.name} · {q.role}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

    </section>
  );
}

export function OneContact() {
  const [a, b, c] = o.closing.lines;
  return (
    <section id="contact" aria-labelledby="contact-title" className="col sec">
      <span className="closing-ollie" aria-hidden="true">
        <Owl mood="happy" className="h-16 w-16" />
      </span>
      <h2 id="contact-title" className="closing-title">
        {a} {b}{" "}
        <Image src="/avatar-face.jpg" alt="" width={112} height={72} className="closing-img" /> {c}{" "}
        <a href={mailto} className="closing-link">
          {o.closing.cta}
        </a>
      </h2>
      <p className="body mt-4">{o.closing.note}</p>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <a href={mailto} className="u-link inline-flex min-h-11 items-center gap-2 text-[15px] font-medium">
          <Mail className="h-4 w-4" aria-hidden="true" />
          {closing.email}
        </a>
        <CopyEmail />
      </div>
      <p className="mt-2 text-[14px] text-muted">{o.hand.sticky}</p>
      <ContactKeys />
    </section>
  );
}
