import { ArrowUpRight, BookOpen, ChefHat, Dumbbell, Footprints, Github, Globe2, Languages, Linkedin, Music, Sparkles, Volleyball, type LucideIcon } from "lucide-react";
import type { Metadata } from "next";
import { OllieCard } from "@/components/one/Client";
import { BigEmail } from "@/components/pages/HelloParts";
import { PageHeader, Section } from "@/components/ui/PageParts";
import { ToneTile } from "@/components/ui/ToneTile";
import { closing, helloPage as hp, life, ui } from "@/content";

export const metadata: Metadata = { title: hp.crumb, description: hp.lead, alternates: { canonical: "/hello" } };

const LINKS: Record<string, LucideIcon> = { linkedin: Linkedin, github: Github };
const LIFE: Record<string, LucideIcon> = { run: Footprints, bolt: Dumbbell, ball: Volleyball, music: Music, chef: ChefHat, book: BookOpen, globe: Globe2 };

export default function HelloPage() {
  return (
    <main id="main" tabIndex={-1} data-page="hello" className="outline-none">
      <PageHeader title={hp.title} lead={hp.lead} />

      <Section id="email" title={hp.emailLabel}>
        <BigEmail />
      </Section>

      <Section id="elsewhere" title={hp.elsewhere}>
        <ul className="rows rows-2">
          {closing.links.map((l) => {
            const Icon = LINKS[l.id] ?? Sparkles;
            return (
              <li key={l.id}>
                <a href={l.href} target="_blank" rel="noopener noreferrer" className="row">
                  <ToneTile icon={Icon} c="" />
                  <span className="min-w-0 flex-1">
                    <span className="row-title">{l.label}</span>
                    <span className="row-sub">{hp.linkNotes[l.id]}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
                  <span className="sr-only">{ui.newTab}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section id="off" title={hp.offTitle} lead={life.lead}>
        <div className="grid gap-6 sm:grid-cols-2">
          <ul className="rows">
            {life.items.map((i) => (
              <li key={i.label} className="row">
                <ToneTile icon={LIFE[i.icon] ?? Sparkles} c="" />
                <span className="row-title">{i.label}</span>
              </li>
            ))}
            <li className="row row-top">
              <ToneTile icon={Languages} c="" />
              <span className="min-w-0 flex-1">
                <span className="row-title">{hp.languagesLabel}</span>
                <span className="row-sub">{life.languages}</span>
              </span>
            </li>
          </ul>
          <div>
            <OllieCard />
          </div>
        </div>
      </Section>
    </main>
  );
}
