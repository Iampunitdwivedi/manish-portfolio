import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import Link from "next/link";
import { closing, homeHero, journeyPage, kindWords, onePage as o, proof, site, ui } from "@/content";
import { mailto } from "@/lib/site";
import { CompanyWall } from "../home/CompanyWall";
import { CopyEmail } from "../ui/CopyEmail";
import { BooleanPanel, CandidateBoard, PayrollPanel, SourcingPanel, TrialPanel, XRayPanel } from "../ui/Panels";
import { ContactKeys } from "./ContactKeys";
import { Shot } from "./Shot";

const external = (href: string) => /^https?:\/\//.test(href);

/** Every section: a small label, one idea, then its content. */
function Head({ id, label, idea }: { id: string; label: string; idea?: string }) {
  return (
    <div className="reveal">
      <h2 id={`${id}-title`} className="sec-label">
        {label}
      </h2>
      {idea && <p className="fs-m mt-1 font-semibold text-text">{idea}</p>}
    </div>
  );
}

/** A quiet link at the end of a section. */
function More({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className="a-link group fs-s mt-6 inline-flex min-h-11 items-center gap-1.5">
      {label}
      <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
    </Link>
  );
}

export function OneHero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="col pb-12 pt-16 md:pb-18 md:pt-28">
      <h1 id="hero-title" className="fs-l">
        {site.name}
      </h1>
      <p className="fs-m mt-5 max-w-[34em] text-text">{o.hero.line}</p>
      <p className="fs-m mt-2 text-muted">{o.hero.now}</p>
      <a href={mailto} className="btn-accent fs-m mt-8 h-11 px-5">
        <Mail className="h-4 w-4" aria-hidden="true" />
        {o.hero.cta}
      </a>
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
    <section id="work" aria-labelledby="work-title" className="col one-sec">
      <Head id="work" label={o.work.label} idea={o.work.idea} />
      {/* phones: swipe sideways through the cards, so the section stays one screen; 640px up: a two-column grid */}
      <ul tabIndex={0} aria-label={o.work.label} className="-mx-4 mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-4 px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0">
        {o.work.items.map((w) => {
          const Draw = SHOTS[w.shot];
          const out = external(w.href);
          const inner = (
            <>
              <Shot>
                <Draw />
              </Shot>
              <span className="flex flex-1 flex-col p-4">
                <span className="fs-m flex items-center gap-1 font-semibold text-text">
                  {w.title}
                  {out && <ArrowUpRight className="h-4 w-4 text-muted" aria-hidden="true" />}
                </span>
                <span className="fs-s mt-1 text-muted">{w.outcome}</span>
              </span>
            </>
          );
          return (
            <li key={w.title} className="reveal flex w-[82%] shrink-0 snap-start sm:w-auto">
              {out ? (
                <a href={w.href} target="_blank" rel="noopener noreferrer" className="work-card w-full">
                  {inner}
                  <span className="sr-only">{ui.newTab}</span>
                </a>
              ) : (
                <Link href={w.href} className="work-card w-full">
                  {inner}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
      <More href={o.work.seeAll.href} label={o.work.seeAll.label} />
    </section>
  );
}

export function OneProof() {
  return (
    <section id="proof" aria-labelledby="proof-title" className="col one-sec">
      <Head id="proof" label={o.proof.label} idea={o.proof.idea} />
      <ul className="mt-8 grid grid-cols-3 gap-3 sm:gap-6">
        {proof.items.map((p) => (
          <li key={p.label} className="reveal">
            <p className="fs-l tnum">
              {p.value}
              {p.suffix}
            </p>
            <h3 className="fs-s mt-2 font-semibold text-text">{p.label}</h3>
            <p className="fs-s text-muted">{p.note}</p>
          </li>
        ))}
      </ul>
      <ul tabIndex={0} aria-label={kindWords.label} className="-mx-4 mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-4 px-4 [scrollbar-width:none] sm:mx-0 sm:block sm:divide-y sm:divide-hairline sm:overflow-visible sm:border-y sm:border-hairline sm:px-0">
        {kindWords.items.map((q) => (
          <li key={q.name} className="reveal w-[82%] shrink-0 snap-start rounded-[12px] border border-hairline p-4 sm:w-auto sm:rounded-none sm:border-0 sm:px-0 sm:py-5">
            <figure>
              <blockquote className="fs-m text-text">“{q.text}”</blockquote>
              <figcaption className="fs-s mt-2 text-muted">
                <span className="font-semibold text-text">{q.name}</span> · {q.role}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <CompanyWall />
      <More href={o.proof.more.href} label={o.proof.more.label} />
    </section>
  );
}

export function OneAbout() {
  return (
    <section id="about" aria-labelledby="about-title" className="col one-sec">
      <Head id="about" label={o.about.label} idea={o.about.idea} />
      <div className="reveal fs-m mt-5 space-y-4 text-text">
        {o.about.paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
      <ul aria-label={homeHero.factsLabel} className="reveal fs-s mt-5 flex flex-wrap gap-x-4 gap-y-1 text-muted">
        {homeHero.facts.map((f) => (
          <li key={f.key}>{f.text}</li>
        ))}
      </ul>
      <p className="reveal fs-s mt-5 text-muted">{o.about.detail}</p>
      <p className="mt-2 flex flex-wrap gap-x-6">
        {o.about.links.map((l) => (
          <More key={l.href} href={l.href} label={l.label} />
        ))}
      </p>
    </section>
  );
}

export function OneNotes() {
  // things I built or shipped; wins and roles already appear in Proof and the hero, so they are left out here
  const notes = journeyPage.entries.filter((e) => e.kind === "tool" || e.kind === "ops" || e.kind === "hire").slice(0, o.notes.count);
  return (
    <section id="notes" aria-labelledby="notes-title" className="col one-sec">
      <Head id="notes" label={o.notes.label} idea={o.notes.idea} />
      <ol className="mt-6 divide-y divide-hairline border-y border-hairline">
        {notes.map((n) => (
          <li key={n.title} className="reveal grid grid-cols-[3.5rem_1fr] gap-x-4 py-4">
            <span className="fs-s tnum text-muted">{n.year}</span>
            <span>
              <span className="fs-m block font-semibold text-text">{n.title}</span>
              <span className="fs-s mt-0.5 line-clamp-2 block text-muted">{n.text}</span>
            </span>
          </li>
        ))}
      </ol>
      <More href={o.notes.more.href} label={o.notes.more.label} />
    </section>
  );
}

export function OneContact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="col one-sec">
      <Head id="contact" label={o.contact.label} />
      <p className="reveal fs-m mt-1 font-semibold text-text">{o.contact.line}</p>
      <div className="reveal mt-6 flex flex-wrap items-center gap-2">
        <a href={mailto} className="a-link fs-m inline-flex min-h-12 items-center gap-2 font-semibold">
          <Mail className="h-4 w-4" aria-hidden="true" />
          {closing.email}
        </a>
        <CopyEmail />
        <span className="fs-s hidden items-center gap-1.5 text-muted sm:inline-flex">
          <kbd className="keycap">C</kbd> {o.contact.copyHint}
        </span>
      </div>
      <ul className="reveal mt-2 flex flex-wrap gap-x-6">
        {closing.links.map((l) => (
          <li key={l.id}>
            <a href={l.href} target="_blank" rel="noopener noreferrer" className="a-link fs-s inline-flex min-h-11 items-center gap-1">
              {l.label}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="sr-only">{ui.newTab}</span>
            </a>
          </li>
        ))}
      </ul>
      <ContactKeys />
    </section>
  );
}
