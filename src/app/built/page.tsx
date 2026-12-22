import type { Metadata } from "next";
import { BuiltFree, BuiltRest, BuiltShowcase } from "@/components/pages/BuiltParts";
import { StackList } from "@/components/pages/StackList";
import { PageHeader, Section } from "@/components/ui/PageParts";
import { builtPage as bp, onePage as o } from "@/content";

export const metadata: Metadata = { title: bp.crumb, description: bp.lead, alternates: { canonical: "/built" } };

/** From most to least visual: live previews, the two free tools, then every other tool by team. */
export default function BuiltPage() {
  return (
    <main id="main" tabIndex={-1} data-page="built" className="outline-none">
      <PageHeader title={bp.title} lead={bp.lead} />
      <Section id="see" title={bp.showcase.title} lead={bp.showcase.lead}>
        <BuiltShowcase />
      </Section>
      <Section id="free" title={bp.free.title} lead={bp.free.lead}>
        <BuiltFree />
      </Section>
      <Section id="all" title={bp.rest.title} lead={bp.rest.lead.replace("{n}", String(bp.more.length))}>
        <BuiltRest />
      </Section>
      <Section id="stack" title={bp.stackTitle} lead={o.stack.idea}>
        <StackList />
      </Section>
    </main>
  );
}
