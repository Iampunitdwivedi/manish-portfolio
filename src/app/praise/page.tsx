import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { Awards, Certifications } from "@/components/pages/PraiseParts";
import { QuoteWall } from "@/components/pages/QuoteWall";
import { PageHeader, Section } from "@/components/ui/PageParts";
import { praisePage as pp, recommendations, ui } from "@/content";

export const metadata: Metadata = { title: pp.crumb, description: pp.lead, alternates: { canonical: "/praise" } };

export default function PraisePage() {
  return (
    <main id="main" tabIndex={-1} data-page="praise" className="outline-none">
      <PageHeader title={pp.title} lead={pp.lead} />

      <Section id="awards" title={pp.awardsTitle} lead={pp.awardsLead}>
        <Awards />
      </Section>

      <Section id="quotes" title={pp.quotesTitle} lead={pp.quotesLead}>
        <QuoteWall />
        <a href={recommendations.linkedin} target="_blank" rel="noopener noreferrer" className="row-link mt-4 sm:ml-4">
          {pp.readAll}
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          <span className="sr-only">{ui.newTab}</span>
        </a>
      </Section>

      <Section id="certs" title={pp.certsTitle} lead={pp.certsLead}>
        <Certifications />
      </Section>
    </main>
  );
}
