import type { Metadata } from "next";
import { BuiltBrowser } from "@/components/pages/BuiltParts";
import { StackList } from "@/components/pages/StackList";
import { PageHeader, Section } from "@/components/ui/PageParts";
import { builtPage as bp, onePage as o } from "@/content";

export const metadata: Metadata = { title: bp.crumb, description: bp.lead, alternates: { canonical: "/built" } };

export default function BuiltPage() {
  return (
    <main id="main" tabIndex={-1} data-page="built" className="outline-none">
      <PageHeader title={bp.title} lead={bp.lead} />
      <section aria-label={bp.title} className="container-x page-sec">
        <BuiltBrowser />
      </section>
      <Section id="stack" title={bp.stackTitle} lead={o.stack.idea}>
        <StackList />
      </Section>
    </main>
  );
}
