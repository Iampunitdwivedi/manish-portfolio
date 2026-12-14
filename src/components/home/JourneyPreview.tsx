import { ArrowRight, Globe2 } from "lucide-react";
import Link from "next/link";
import { journeyPreview as j } from "@/content";
import { ExperienceList } from "../ui/ExperienceList";
import { SectionHeader } from "../ui/SectionHeader";
import { ToneTile } from "../ui/ToneTile";

const REACH = "#16a34a";

/** Every company on one even list (Fireflies.ai's roles fold into a dropdown), with hiring reach beside it. */
export function JourneyPreview() {
  return (
    <section id="journey-preview" data-mood="teal" aria-labelledby="journey-preview-title" className="section mood-wash border-t border-hairline">
      <div className="container-x">
        <SectionHeader id="journey-preview" label={j.label} title={j.title} lead={j.lead} />
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ExperienceList className="reveal" />
            <Link href={j.link.href} className="group mt-6 inline-flex min-h-11 items-center gap-2 text-ember">
              {j.link.label}
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>
          <div className="reveal card tone-top tone-glow self-start lg:col-span-5" style={{ "--c": REACH, "--i": 1 } as React.CSSProperties}>
            <div className="flex items-center gap-3">
              <ToneTile icon={Globe2} c={REACH} />
              <p className="tone-label">{j.reachLabel}</p>
            </div>
            <p className="mt-6 text-[56px] font-semibold leading-none tracking-[-0.04em] text-text">{j.reachStat}</p>
            <p className="mt-2 text-text">{j.reachStatLabel}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {j.regions.map((r) => (
                <li key={r} className="tone-pill">
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
