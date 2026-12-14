import { ArrowUpRight, BookOpen, ChefHat, Dumbbell, Footprints, Github, Globe2, Languages, Linkedin, Music, Sparkles, Volleyball, type LucideIcon } from "lucide-react";
import type { Metadata } from "next";
import { BigEmail } from "@/components/pages/HelloParts";
import { BlockTitle, PageHeader, UpNext } from "@/components/ui/PageParts";
import { ToneTile } from "@/components/ui/ToneTile";
import { closing, helloPage as hp, life, ui } from "@/content";

export const metadata: Metadata = { title: hp.crumb, description: hp.lead, alternates: { canonical: "/hello" } };

const tone = (c: string) => ({ "--c": c }) as React.CSSProperties;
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

      <section aria-label={hp.crumb} className="container-x pb-12 md:pb-16">
        <div className="reveal max-w-[760px]">
          <BigEmail />
        </div>
        <h2 className="reveal t-label mt-8">{hp.elsewhere}</h2>
        <ul className="reveal mt-3 grid max-w-[760px] gap-3 sm:grid-cols-2">
          {closing.links.map((l) => {
            const m = LINKS[l.id] ?? NEUTRAL;
            return (
              <li key={l.id}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card lift press tone-top group flex h-full items-center gap-4 p-4!"
                  style={tone(m.c)}
                >
                  <ToneTile icon={m.icon} c={m.c} size="lg" />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[16px] font-semibold tracking-[-0.015em] text-text">{l.label}</span>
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

      <section aria-labelledby="off" className="container-x border-t border-hairline py-12 md:py-16">
        <BlockTitle id="off" title={hp.offTitle} lead={life.lead} />
        <ul className="reveal mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {life.items.map((i) => {
            const m = LIFE[i.icon] ?? NEUTRAL;
            return (
              <li key={i.label} className="flex items-center gap-3 rounded-xl border border-hairline bg-surface px-3 py-2.5" style={tone(m.c)}>
                <ToneTile icon={m.icon} c={m.c} size="sm" />
                <span className="text-[15px] font-medium text-text">{i.label}</span>
              </li>
            );
          })}
          <li className="flex items-center gap-3 rounded-xl border border-hairline bg-surface px-3 py-2.5 " style={tone("#2f6fec")}>
            <ToneTile icon={Languages} c="#2f6fec" size="sm" />
            <span className="min-w-0">
              <span className="block tone-label">{hp.languagesLabel}</span>
              {/* one language per line, so the tile stays tidy */}
              {life.languages.split(" · ").map((l) => (
                <span key={l} className="block t-small leading-snug text-text">
                  {l}
                </span>
              ))}
            </span>
          </li>
        </ul>
      </section>

      <UpNext from="/hello" />
    </main>
  );
}
