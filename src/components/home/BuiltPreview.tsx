import { ArrowRight, ArrowUpRight, Bot, Braces, FileText, ScanSearch, Search, Wallet, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { builtPreview as b, builtPage, ui } from "@/content";
import { CandidateBoard } from "../ui/Panels";
import { SectionHeader } from "../ui/SectionHeader";

const icons: Record<string, LucideIcon> = { search: Search, wallet: Wallet, file: FileText, bot: Bot, xray: ScanSearch, braces: Braces };

/** The candidate board as the one large visual on a soft tile, then the other tools in an even grid of equal-height cards. */
export function BuiltPreview() {
  return (
    <section id="built-preview" aria-labelledby="built-preview-title" className="section">
      <div className="container-x">
        <SectionHeader id="built-preview" label={b.label} title={b.title} lead={b.lead} />
        <div className="reveal stage-tile mt-8">
          <CandidateBoard live />
        </div>
        <ul className="mt-4 grid gap-4 md:grid-cols-3">
          {b.tools.map((t) => {
            const Icon = icons[t.icon] ?? Search;
            return (
              <li key={t.title} className="reveal card flex h-full flex-col">
                <span className="tone-icon h-9 w-9" aria-hidden="true">
                  <Icon />
                </span>
                <h3 className="t-card mt-4">{t.title}</h3>
                <p className="mt-1 t-small text-muted">{t.text}</p>
              </li>
            );
          })}
        </ul>
        <p className="mt-10 t-small text-muted">{builtPage.liveLead}</p>
        <ul aria-label={b.liveLabel} className="mt-3 grid gap-4 md:grid-cols-2">
          {builtPage.live.map((l) => {
            const Icon = icons[l.icon] ?? Search;
            return (
              <li key={l.title} className="reveal card lift group relative flex h-full items-start gap-4">
                <span className="tone-icon h-9 w-9" aria-hidden="true">
                  <Icon />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-3">
                    <p className="tone-label">{b.liveLabel}</p>
                    <a href={l.repo} target="_blank" rel="noopener noreferrer" className="relative z-10 -my-1 inline-flex h-8 items-center gap-1 rounded-full border border-hairline bg-surface px-3 text-[13px] text-muted transition-colors duration-150 after:absolute after:-inset-y-1.5 after:inset-x-0 after:content-[''] hover:text-text">
                      {builtPage.code}
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      <span className="sr-only">
                        {l.title} on GitHub, {ui.newTab}
                      </span>
                    </a>
                  </div>
                  <h3 className="t-card mt-1">
                    <a href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 after:absolute after:inset-0 after:content-['']">
                      {l.title}
                      <ArrowUpRight className="h-4 w-4 text-muted transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                      <span className="sr-only">{ui.newTab}</span>
                    </a>
                  </h3>
                  <p className="mt-2 t-small text-muted">{l.text}</p>
                </div>
              </li>
            );
          })}
        </ul>
        <Link href={b.link.href} className="text-link group mt-8 inline-flex min-h-11 items-center gap-2 text-ember">
          {b.link.label}
          <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
