import { Box, BriefcaseBusiness, Scale, ShieldCheck, Smartphone, Workflow, Code2, GraduationCap, Handshake, HeartHandshake, LifeBuoy, Megaphone, Palette, Rocket, School, Users, Wallet, type LucideIcon } from "lucide-react";
import type { Metadata } from "next";
import { Changelog } from "@/components/pages/JourneyParts";
import { CountryFlags, FlagTile } from "@/components/ui/CountryFlags";
import { ExperienceList } from "@/components/ui/ExperienceList";
import { PageHeader, Section } from "@/components/ui/PageParts";
import { ToneTile } from "@/components/ui/ToneTile";
import { journey, journeyPage as jp } from "@/content";

export const metadata: Metadata = { title: jp.crumb, description: jp.lead, alternates: { canonical: "/journey" } };

/** Each team built from scratch, with its own icon. Unknown names fall back to a neutral people icon. */
const TEAM_ICONS: Record<string, LucideIcon> = {
  Engineering: Code2,
  "Partnerships & GTM": Handshake,
  Finance: Wallet,
  "Customer Success": HeartHandshake,
  "Customer Onboarding": Rocket,
  Product: Box,
  Design: Palette,
  Marketing: Megaphone,
  Support: LifeBuoy,
  "Business Ops": BriefcaseBusiness,
  "People & TA": Users,
  Legal: Scale,
  Security: ShieldCheck,
  Automation: Workflow,
  Mobile: Smartphone,
};
const EDU = [GraduationCap, School];

export default function JourneyPage() {
  return (
    <main id="main" tabIndex={-1} data-page="journey" className="outline-none">
      <PageHeader title={jp.title} lead={jp.lead} />

      <Section id="companies" title={jp.companiesTitle} lead={jp.companiesLead}>
        <ExperienceList />
      </Section>

      <Section id="changelog" title={jp.timelineTitle} lead={jp.timelineLead}>
        <Changelog />
      </Section>

      <Section id="offsites" title={jp.offsitesTitle}>
        <ul className="rows rows-2">
          {jp.offsites.map((o) => (
            <li key={o.place} className="row">
              <FlagTile country={o.country} />
              <span className="min-w-0 flex-1">
                <span className="row-title">
                  {o.place}
                  {o.country.toLowerCase() !== o.place.toLowerCase() && `, ${o.country}`}
                </span>
                <span className="row-sub">{o.note}</span>
              </span>
              <span className="row-meta tnum">{o.year}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="teams" title={jp.teamsTitle} lead={jp.teamsLead}>
        <ul className="rows rows-2">
          {jp.teams.map((t) => (
            <li key={t} className="row">
              <ToneTile icon={TEAM_ICONS[t] ?? Users} c="" />
              <span className="row-title">{t}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="countries" title={jp.countriesTitle}>
        <CountryFlags />
      </Section>

      <Section id="education" title={jp.educationTitle}>
        <ul className="rows">
          {journey.education.map((e, i) => (
            <li key={e.title} className="row">
              <ToneTile icon={EDU[i % EDU.length]} c="" />
              <span className="min-w-0 flex-1">
                <span className="row-title">{e.title}</span>
                <span className="row-sub">{e.detail}</span>
              </span>
              <span className="row-meta tnum">{e.years}</span>
            </li>
          ))}
        </ul>
      </Section>
    </main>
  );
}
