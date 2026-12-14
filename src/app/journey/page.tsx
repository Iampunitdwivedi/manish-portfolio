import { Box, BriefcaseBusiness, Code2, Globe2, GraduationCap, Handshake, HeartHandshake, LifeBuoy, MapPin, Megaphone, Palette, Rocket, School, Users, Wallet, type LucideIcon } from "lucide-react";
import type { Metadata } from "next";
import { Changelog, Experience, JourneyStats } from "@/components/pages/JourneyParts";
import { BlockTitle, PageHeader, UpNext } from "@/components/ui/PageParts";
import { ToneTile } from "@/components/ui/ToneTile";
import { engine, journey, journeyPage as jp } from "@/content";

export const metadata: Metadata = { title: jp.crumb, description: jp.lead, alternates: { canonical: "/journey" } };

const tone = (c: string) => ({ "--c": c }) as React.CSSProperties;

/** One colour per off-site, oldest to newest. */
const OFFSITE_TONES = ["#0d9488", "#2f6fec", "#8b5cf6", "#f0642e"];

/** Each team built from scratch, with its own icon and colour. Unknown names fall back to a neutral people icon. */
const TEAM_ICONS: Record<string, { icon: LucideIcon; c: string }> = {
  Engineering: { icon: Code2, c: "#2f6fec" },
  "Partnerships & GTM": { icon: Handshake, c: "#e0901a" },
  Finance: { icon: Wallet, c: "#16a34a" },
  "Customer Success": { icon: HeartHandshake, c: "#e11d48" },
  "Customer Onboarding": { icon: Rocket, c: "#0d9488" },
  Product: { icon: Box, c: "#8b5cf6" },
  Design: { icon: Palette, c: "#db2777" },
  Marketing: { icon: Megaphone, c: "#f0642e" },
  Support: { icon: LifeBuoy, c: "#0284c7" },
  "Business Ops": { icon: BriefcaseBusiness, c: "#6366f1" },
  "People & TA": { icon: Users, c: "#ca8a04" },
};
const EDU = [
  { icon: GraduationCap, c: "#6366f1" },
  { icon: School, c: "#e0901a" },
];

export default function JourneyPage() {
  return (
    <main id="main" tabIndex={-1} data-mood="blue" className="outline-none">
      <PageHeader crumb={jp.crumb} title={jp.title} lead={jp.lead} />

      <section aria-label={jp.statsLabel} className="container-x pb-12 md:pb-14">
        <JourneyStats />
      </section>

      <section aria-labelledby="companies" className="container-x scroll-mt-24 border-t border-hairline py-12 md:py-16">
        <BlockTitle id="companies" title={jp.companiesTitle} lead={jp.companiesLead} />
        <div className="mt-6">
          <Experience />
        </div>
      </section>

      <section aria-labelledby="changelog" className="container-x scroll-mt-24 border-t border-hairline py-12 md:py-16">
        <BlockTitle id="changelog" title={jp.timelineTitle} lead={jp.timelineLead} />
        <div className="mt-6">
          <Changelog />
        </div>
      </section>

      <section aria-labelledby="offsites" className="container-x scroll-mt-24 border-t border-hairline py-12 md:py-16">
        <BlockTitle id="offsites" title={jp.offsitesTitle} />
        <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {jp.offsites.map((o, i) => {
            const c = OFFSITE_TONES[i % OFFSITE_TONES.length];
            return (
              <li key={o.place} className="reveal card tone-top tone-glow flex flex-col p-5!" style={{ ...tone(c), "--i": i } as React.CSSProperties}>
                <div className="flex items-start justify-between gap-3">
                  <ToneTile icon={MapPin} c={c} size="lg" />
                  <span className="tone-pill tnum">{o.year}</span>
                </div>
                <p className="mt-4 text-[18px] font-semibold tracking-[-0.02em] text-text">{o.place}</p>
                <p className="tone-label mt-0.5">{o.country}</p>
                <p className="mt-3 border-t border-hairline pt-3 t-small text-muted">{o.note}</p>
              </li>
            );
          })}
        </ol>
      </section>

      <section aria-labelledby="teams" className="container-x scroll-mt-24 border-t border-hairline py-12 md:py-16">
        <BlockTitle id="teams" title={jp.teamsTitle} lead={jp.teamsLead} />
        <ul className="reveal mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {jp.teams.map((t) => {
            const m = TEAM_ICONS[t] ?? { icon: Users, c: "#8b919c" };
            return (
              <li key={t} className="flex items-center gap-3 rounded-xl border border-hairline bg-surface px-3 py-2.5" style={tone(m.c)}>
                <ToneTile icon={m.icon} c={m.c} size="sm" />
                <span className="text-[15px] font-medium text-text">{t}</span>
              </li>
            );
          })}
        </ul>
        <div id="countries" className="reveal card tone-top tone-glow mt-6 flex scroll-mt-24 gap-4 p-5!" style={tone("#16a34a")}>
          <ToneTile icon={Globe2} c="#16a34a" size="lg" />
          <div className="min-w-0">
            <h3 className="text-[16px] font-semibold tracking-[-0.015em] text-text">{jp.countriesTitle}</h3>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {engine.countries.map((c) => (
                <li key={c} className="rounded-full border border-hairline px-2.5 py-0.5 text-[13px] text-muted">
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="education" className="container-x scroll-mt-24 border-t border-hairline py-12 md:py-16">
        <BlockTitle id="education" title={jp.educationTitle} />
        <ul className="mt-6 grid gap-3 md:grid-cols-2 md:gap-6">
          {journey.education.map((e, i) => {
            const m = EDU[i % EDU.length];
            return (
              <li key={e.title} className="reveal card tone-top flex h-full gap-4" style={{ ...tone(m.c), "--i": i } as React.CSSProperties}>
                <ToneTile icon={m.icon} c={m.c} size="lg" />
                <div className="min-w-0">
                  <span className="tone-pill tnum">{e.years}</span>
                  <p className="mt-2 text-[17px] font-semibold tracking-[-0.015em] text-text">{e.title}</p>
                  <p className="mt-1 t-small text-muted">{e.detail}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <UpNext from="/journey" />
    </main>
  );
}
