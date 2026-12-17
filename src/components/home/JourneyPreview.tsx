import { ArrowRight, Globe2 } from "lucide-react";
import Link from "next/link";
import { journeyPreview as j } from "@/content";
import { ExperienceList } from "../ui/ExperienceList";
import { SectionHeader } from "../ui/SectionHeader";

/** Every company on one full-width timeline (Fireflies.ai's roles fold into a dropdown), with hiring reach as a slim row under it. */
export function JourneyPreview() {
  return (
    <section id="journey-preview" aria-labelledby="journey-preview-title" className="section">
      <div className="container-x">
        <SectionHeader id="journey-preview" label={j.label} title={j.title} lead={j.lead} />
        <ExperienceList className="reveal mt-8" />
        <div className="reveal card mt-4 flex flex-col gap-3 px-5! py-4! md:flex-row md:items-center md:gap-6 md:px-6!">
          <p className="flex items-center gap-3">
            <span className="tone-icon h-8 w-8" aria-hidden="true">
              <Globe2 />
            </span>
            <span className="tone-label">{j.reachLabel}</span>
          </p>
          <p className="flex items-baseline gap-2 text-text">
            <span className="text-[22px] font-semibold tracking-[-0.02em] tnum">{j.reachStat}</span>
            <span className="t-small text-muted">{j.reachStatLabel}</span>
          </p>
          <ul className="flex flex-wrap gap-2 md:ml-auto">
            {j.regions.map((r) => (
              <li key={r} className="tone-pill">
                {r}
              </li>
            ))}
          </ul>
        </div>
        <Link href={j.link.href} className="text-link group mt-6 inline-flex min-h-11 items-center gap-2 text-ember">
          {j.link.label}
          <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
