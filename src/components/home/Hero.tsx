import { ArrowRight, Building2, Globe2, Mail, Users, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { homeHero } from "@/content";
import { mailto } from "@/lib/site";
import { LocalTime } from "../ui/LocalTime";
import { ToneTile } from "../ui/ToneTile";
import { CompanyWall } from "./CompanyWall";

/** One colour and icon per quick fact under the headline. */
const FACTS: Record<string, { icon: LucideIcon; c: string }> = {
  home: { icon: Building2, c: "#8b5cf6" },
  teams: { icon: Users, c: "#2f6fec" },
  reach: { icon: Globe2, c: "#16a34a" },
};

/** Centred hero: one status line, one headline, one sentence, two buttons, then the companies. Search lives in the top bar. */
export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative -mt-16 overflow-hidden">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-glow" aria-hidden="true" />

      <div className="container-x relative pb-12 pt-28 text-center md:pb-24 md:pt-44">
        <p className="inline-flex items-center gap-2 t-small text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-ember" aria-hidden="true" />
          <span className="text-text">{homeHero.status}</span>
          <span aria-hidden="true">·</span>
          <LocalTime /> {homeHero.timeSuffix}
        </p>

        <h1 id="hero-title" className="t-hero mx-auto mt-6">
          {homeHero.headline.map((line, i) => (
            <span key={line} className={`line-in ${i === 1 ? "text-grad" : ""}`}>
              {line}
            </span>
          ))}
        </h1>
        <p className="measure mx-auto mt-6 text-[17px] text-muted md:text-[19px]">{homeHero.sub}</p>

        <ul aria-label={homeHero.factsLabel} className="mx-auto mt-7 flex max-w-2xl flex-wrap items-center justify-center gap-2">
          {homeHero.facts.map((f) => {
            const m = FACTS[f.key];
            return (
              <li key={f.key} className="fact-chip" style={{ "--c": m.c } as React.CSSProperties}>
                <ToneTile icon={m.icon} c={m.c} size="xs" />
                {f.text}
              </li>
            );
          })}
        </ul>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <a href={mailto} className="btn-gloss h-11 px-5 text-[15px]">
            <Mail className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            {homeHero.primary.label}
          </a>
          <Link href={homeHero.secondary.href} className="btn-ghost group h-11 px-5 text-[15px]">
            {homeHero.secondary.label}
            <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" strokeWidth={1.5} aria-hidden="true" />
          </Link>
        </div>
        <CompanyWall />
      </div>
    </section>
  );
}
