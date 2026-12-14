import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { Awards, Certifications, IconTile, PraiseStats } from "@/components/pages/PraiseParts";
import { QuoteWall } from "@/components/pages/QuoteWall";
import { BlockTitle, PageHeader, UpNext } from "@/components/ui/PageParts";
import { praisePage as pp, recommendations, ui } from "@/content";

export const metadata: Metadata = { title: pp.crumb, description: pp.lead, alternates: { canonical: "/praise" } };

export default function PraisePage() {
  return (
    <main id="main" tabIndex={-1} data-mood="amber" className="outline-none">
      <PageHeader crumb={pp.crumb} title={pp.title} lead={pp.lead} />

      <section aria-label={pp.statsLabel} className="container-x pb-12 md:pb-14">
        <PraiseStats />
      </section>

      <section aria-labelledby="awards" className="container-x scroll-mt-24 border-t border-hairline py-12 md:py-16">
        <BlockTitle id="awards" title={pp.awardsTitle} lead={pp.awardsLead} icon={<IconTile name="trophy" size="sm" />} />
        <Awards />
      </section>

      <section aria-labelledby="quotes" className="container-x scroll-mt-24 border-t border-hairline py-12 md:py-16">
        <BlockTitle id="quotes" title={pp.quotesTitle} lead={pp.quotesLead} icon={<IconTile name="quote" size="sm" />} />
        <QuoteWall />
        <a href={recommendations.linkedin} target="_blank" rel="noopener noreferrer" className="group mt-4 inline-flex sm:ml-6 min-h-11 items-center gap-1 align-middle text-ember">
          {pp.readAll}
          <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          <span className="sr-only">{ui.newTab}</span>
        </a>
      </section>

      <section aria-labelledby="certs" className="container-x scroll-mt-24 border-t border-hairline py-12 md:py-16">
        <BlockTitle id="certs" title={pp.certsTitle} lead={pp.certsLead} icon={<IconTile name="cap" size="sm" />} />
        <Certifications />
      </section>

      <UpNext from="/praise" />
    </main>
  );
}
