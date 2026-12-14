import { ArrowRight, ArrowUpRight, Bot, Braces, FileText, ScanSearch, Search, Wallet } from "lucide-react";
import Link from "next/link";
import { builtPreview as b, builtPage, ui } from "@/content";
import { CandidateBoard } from "../ui/Panels";
import { ToneTile } from "../ui/ToneTile";
import { SectionHeader } from "../ui/SectionHeader";

/** Icons and colours follow the Built page's categories: teal sourcing, violet people ops, amber automation, blue recruiting. */
const icons = {
  search: { icon: Search, c: "#0d9488" },
  wallet: { icon: Wallet, c: "#8b5cf6" },
  file: { icon: FileText, c: "#2f6fec" },
  bot: { icon: Bot, c: "#e0901a" },
} as const;
/** The two free sourcing tools, one colour each so they read apart. */
const liveIcons = { xray: { icon: ScanSearch, c: "#0d9488" }, braces: { icon: Braces, c: "#2f6fec" } } as const;
const NEUTRAL = { icon: Search, c: "#8b919c" };

export function BuiltPreview() {
  return (
    <section id="built-preview" data-mood="green" aria-labelledby="built-preview-title" className="section mood-wash border-t border-hairline">
      <div className="container-x">
        <SectionHeader id="built-preview" label={b.label} title={b.title} lead={b.lead} />
        <div className="mt-8 grid gap-3 sm:gap-6 lg:grid-cols-12">
          <div className="reveal lg:col-span-8 lg:h-full">
            <CandidateBoard />
          </div>
          <ul className="grid gap-3 sm:grid-cols-3 sm:gap-6 lg:col-span-4 lg:grid-cols-1">
            {b.tools.map((t, i) => {
              const m = icons[t.icon as keyof typeof icons] ?? NEUTRAL;
              return (
                <li key={t.title} className="reveal card lift spotlight tone-top group grid h-full grid-cols-[auto_1fr] content-start gap-x-3 p-4! sm:flex sm:flex-col sm:p-5! md:p-6!" style={{ "--i": i + 1, "--c": m.c } as React.CSSProperties}>
                  <span className="row-span-2">
                    <ToneTile icon={m.icon} c={m.c} />
                  </span>
                  <h3 className="t-card sm:mt-4">{t.title}</h3>
                  <p className="mt-1 t-small text-muted sm:mt-2">{t.text}</p>
                </li>
              );
            })}
          </ul>
        </div>
        <p className="mt-6 t-small text-muted">{builtPage.liveLead}</p>
        <ul aria-label={b.liveLabel} className="mt-3 grid gap-3 sm:grid-cols-2 sm:gap-6">
          {builtPage.live.map((l, i) => {
            const m = liveIcons[l.icon as keyof typeof liveIcons] ?? NEUTRAL;
            return (
              <li key={l.title} className="reveal card lift spotlight tone-top tone-glow group relative flex items-start gap-4" style={{ "--i": i + 1, "--c": m.c } as React.CSSProperties}>
                <span className="shrink-0">
                  <ToneTile icon={m.icon} c={m.c} size="lg" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-3">
                    <p className="tone-label">{b.liveLabel}</p>
                    <a href={l.repo} target="_blank" rel="noopener noreferrer" className="relative z-10 -my-1 inline-flex h-8 items-center gap-1 rounded-full border border-hairline bg-surface px-3 text-[13px] text-muted transition-colors duration-200 after:absolute after:-inset-y-1.5 after:inset-x-0 after:content-[''] hover:text-text">
                      {builtPage.code}
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                      <span className="sr-only">
                        {l.title} on GitHub, {ui.newTab}
                      </span>
                    </a>
                  </div>
                  <h3 className="t-card mt-1">
                    <a href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 after:absolute after:inset-0 after:content-['']">
                      {l.title}
                      <ArrowUpRight className="h-4 w-4 text-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.5} aria-hidden="true" />
                      <span className="sr-only">{ui.newTab}</span>
                    </a>
                  </h3>
                  <p className="mt-2 t-small text-muted">{l.text}</p>
                </div>
              </li>
            );
          })}
        </ul>
        <Link href={b.link.href} className="group mt-8 inline-flex min-h-11 items-center gap-2 text-ember">
          {b.link.label}
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" strokeWidth={1.5} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
