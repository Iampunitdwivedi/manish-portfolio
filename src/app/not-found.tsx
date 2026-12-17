import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageParts";
import { notFoundPage as nf, pageLinks } from "@/content";

export default function NotFound() {
  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <PageHeader crumb={nf.crumb} title={nf.title} lead={nf.lead} />
      <div className="container-x pb-24">
        <Link href="/" className="btn-gloss h-12 px-6 text-[15px]">
          {nf.cta}
        </Link>
        <p className="t-label mt-12">{nf.orLabel}</p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {pageLinks.map((n) => (
            <li key={n.href}>
              <Link href={n.href} className="btn-ghost group h-11 px-4 text-[15px]">
                {n.label}
                <ArrowRight className="h-4 w-4 opacity-60 transition-transform duration-200 group-hover:translate-x-0.5" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
