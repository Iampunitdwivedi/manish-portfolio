import { AlarmClock, ArrowRight, BarChart3, Bot, DoorOpen, Handshake, HeartHandshake, KeyRound, MessageSquareHeart, MessagesSquare, Search, ShieldCheck, Sparkles, Target, Unlock, type LucideIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader, Section } from "@/components/ui/PageParts";
import { ToneTile } from "@/components/ui/ToneTile";
import { approachPage as ap } from "@/content";

export const metadata: Metadata = { title: ap.crumb, description: ap.lead, alternates: { canonical: "/approach" } };

/** One icon per rule, in the order the rules are listed in src/content.ts. */
const RULES: LucideIcon[] = [Search, Handshake, Bot, MessageSquareHeart, Target];
/** One icon per working habit. */
const HOW: LucideIcon[] = [MessagesSquare, ShieldCheck, HeartHandshake, BarChart3, KeyRound, Unlock, Sparkles, AlarmClock, DoorOpen];

function NumberedRows({ items, icons }: { items: { title: string; text: string }[]; icons: LucideIcon[] }) {
  return (
    <ol className="rows">
      {items.map((r, i) => (
        <li key={r.title} className="row row-top">
          <span className="num-n tnum" aria-hidden="true">
            {String(i + 1).padStart(2, "0")}
          </span>
          <ToneTile icon={icons[i] ?? Sparkles} c="" />
          <span className="min-w-0 flex-1">
            <span className="row-title">{r.title}</span>
            <span className="mt-0.5 block text-[14px] text-muted">{r.text}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}

export default function ApproachPage() {
  return (
    <main id="main" tabIndex={-1} data-page="approach" className="outline-none">
      <PageHeader title={ap.title} lead={ap.lead} />

      {/* the rules are the page title, so they follow it directly, with no second heading */}
      <section id="rules" aria-label={ap.title} className="container-x page-sec reveal">
        <NumberedRows items={ap.rules} icons={RULES} />
      </section>

      {/* the automations are described once, on Built; here, one line and a link */}
      <Section id="bots" title={ap.botsTitle} lead={ap.botsLead}>
        <Link href={ap.botsLink.href} className="row-link">
          {ap.botsLink.label}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </Section>

      <Section id="how" title={ap.howTitle} lead={ap.howLead}>
        <NumberedRows items={ap.how} icons={HOW} />
      </Section>
    </main>
  );
}
