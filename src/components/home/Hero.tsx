import { ArrowRight, Mail } from "lucide-react";
import Link from "next/link";
import { homeHero } from "@/content";
import { mailto } from "@/lib/site";
import { LocalTime } from "../ui/LocalTime";
import { CompanyWall } from "./CompanyWall";

/** Centred hero: a status line, the headline, one short paragraph, three facts as one line of text, two buttons,
    then the company logos, all inside the first screen on a laptop. Search lives in the top bar. */
export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative -mt-16">
      <div className="container-x relative pb-12 pt-24 text-center md:pb-16 md:pt-32">
        <p className="inline-flex items-center gap-2 t-small text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-ok" aria-hidden="true" />
          <span className="text-text">{homeHero.status}</span>
          <span aria-hidden="true">·</span>
          <LocalTime /> {homeHero.timeSuffix}
        </p>

        <h1 id="hero-title" className="t-hero mx-auto mt-5">
          {homeHero.headline.map((line, i) => (
            <span key={line} className={`line-in ${i === 1 ? "text-grad" : ""}`}>
              {line}
            </span>
          ))}
        </h1>
        <p className="measure mx-auto mt-5 text-[17px] text-muted md:text-[18px]">{homeHero.sub}</p>

        <ul aria-label={homeHero.factsLabel} className="fact-row mx-auto mt-4">
          {homeHero.facts.map((f) => (
            <li key={f.key}>{f.text}</li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a href={mailto} className="btn-gloss h-11 px-5 text-[15px]">
            <Mail className="h-4 w-4" aria-hidden="true" />
            {homeHero.primary.label}
          </a>
          <Link href={homeHero.secondary.href} className="btn-ghost group h-11 px-5 text-[15px]">
            {homeHero.secondary.label}
            <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </div>
        <CompanyWall />
      </div>
    </section>
  );
}
