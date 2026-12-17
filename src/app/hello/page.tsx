import { ArrowUpRight, BookOpen, ChefHat, Dumbbell, Footprints, Github, Globe2, Languages, Linkedin, Music, Sparkles, Volleyball, type LucideIcon } from "lucide-react";
import type { Metadata } from "next";
import { BigEmail } from "@/components/pages/HelloParts";
import { BlockTitle, PageHeader, UpNext } from "@/components/ui/PageParts";
import { PlaneTrail } from "@/components/ui/PaperPlane";
import { ToneTile } from "@/components/ui/ToneTile";
import { closing, helloPage as hp, life, ui } from "@/content";

export const metadata: Metadata = { title: hp.crumb, description: hp.lead, alternates: { canonical: "/hello" } };

type Look = { icon: LucideIcon; c: string };

/** LinkedIn in its own blue; GitHub in a neutral slate that reads in both themes. */
const LINKS: Record<string, Look> = {
  linkedin: { icon: Linkedin, c: "#0a66c2" },
  github: { icon: Github, c: "#6e7681" },
};

/** One icon and colour per interest, keyed by the icon name in life.items. Unknown keys get a neutral sparkle. */
const LIFE: Record<string, Look> = {
  run: { icon: Footprints, c: "#e11d48" },
  bolt: { icon: Dumbbell, c: "#e0901a" },
  ball: { icon: Volleyball, c: "#f0642e" },
  music: { icon: Music, c: "#8b5cf6" },
  chef: { icon: ChefHat, c: "#db2777" },
  book: { icon: BookOpen, c: "#0d9488" },
  globe: { icon: Globe2, c: "#16a34a" },
};
const NEUTRAL: Look = { icon: Sparkles, c: "#8b919c" };

export default function HelloPage() {
  return (
    <main id="main" tabIndex={-1} data-mood="violet" className="outline-none">
      <PageHeader crumb={hp.crumb} title={hp.title} lead={hp.lead} />

      <section aria-label={hp.crumb} className="container-x">
        <div className="reveal">
          <BigEmail />
        </div>
        <PlaneTrail className="hello-trail" />
        <h2 className="reveal sec-title mt-6">{hp.elsewhere}</h2>
        <ul className="reveal mt-6 grid gap-3 sm:grid-cols-2">
          {closing.links.map((l) => {
            const m = LINKS[l.id] ?? NEUTRAL;
            return (
              <li key={l.id}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card lift press group flex h-full items-center gap-3"
                >
                  <ToneTile icon={m.icon} c={m.c} />
                  <span className="min-w-0 flex-1">
                    <span className="block t-card text-text">{l.label}</span>
                    <span className="mt-0.5 block t-small text-muted">{hp.linkNotes[l.id]}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.5} aria-hidden="true" />
                  <span className="sr-only">{ui.newTab}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="off" className="container-x">
        <BlockTitle id="off" title={hp.offTitle} lead={life.lead} />
        <ul className="reveal mt-6 flex flex-wrap gap-2">
          {life.items.map((i) => {
            const m = LIFE[i.icon] ?? NEUTRAL;
            return (
              <li key={i.label} className="life-chip">
                <m.icon className="h-3.5 w-3.5" style={{ color: m.c }} aria-hidden="true" />
                {i.label}
              </li>
            );
          })}
          <li className="life-chip">
            <Languages className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="text-muted">{hp.languagesLabel}:</span> {life.languages}
          </li>
        </ul>
      </section>

      <UpNext from="/hello" />
    </main>
  );
}
