import type { Metadata } from "next";
import { BuiltBrowser } from "@/components/pages/BuiltParts";
import { ToolBoard } from "@/components/pages/ToolBoard";
import { PageHeader, UpNext } from "@/components/ui/PageParts";
import { builtPage as bp } from "@/content";

export const metadata: Metadata = { title: bp.crumb, description: bp.lead, alternates: { canonical: "/built" } };

export default function BuiltPage() {
  return (
    <main id="main" tabIndex={-1} data-mood="green" className="outline-none">
      <PageHeader crumb={bp.crumb} title={bp.title} lead={bp.lead} />
      <div className="container-x pb-12 md:pb-16">
        <ToolBoard />
        <BuiltBrowser />
      </div>
      <UpNext from="/built" />
    </main>
  );
}
