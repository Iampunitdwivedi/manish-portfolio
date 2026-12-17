import { ArrowUp, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { footer, ui } from "@/content";
import { LocalTime } from "./LocalTime";
import { FooterOllie } from "./OllieCompanion";

const external = (href: string) => /^https?:\/\//.test(href);
const linkCls = "inline-flex min-h-11 items-center gap-1 t-small text-muted transition-colors duration-150 hover:text-text";

/** Footer: Ollie with my name and role on the left, the links in two labelled groups on the right, then a quiet
    bottom line. The name appears once; the top bar already carries the avatar, so the footer's mark is Ollie. */
export function Footer() {
  return (
    <footer className="border-t border-hairline">
      <div className="container-x grid gap-10 py-12 md:grid-cols-[1fr_auto] md:gap-16 md:py-14">
        <FooterOllie name={footer.copyright} tagline={footer.tagline} />
        <div className="grid grid-cols-2 gap-10 sm:gap-16">
          {footer.groups.map((g) => (
            <nav key={g.title} aria-label={g.title}>
              <p className="t-label">{g.title}</p>
              <ul className="mt-2">
                {g.links.map((l) => (
                  <li key={l.href}>
                    {external(l.href) ? (
                      <a href={l.href} target="_blank" rel="noopener noreferrer" className={linkCls}>
                        {l.label}
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        <span className="sr-only">{ui.newTab}</span>
                      </a>
                    ) : (
                      <Link href={l.href} className={linkCls}>
                        {l.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      <div className="container-x flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-hairline py-4">
        <p className="flex flex-wrap items-center gap-x-4 gap-y-1 t-small text-muted">
          <span>
            © {new Date().getFullYear()} · {footer.place} · <LocalTime /> {footer.timeSuffix}
          </span>
          <span className="hidden items-center gap-1.5 md:inline-flex">
            <kbd className="keycap">⌘K</kbd> {footer.searchHint}
          </span>
        </p>
        <a href="#main" className={linkCls}>
          {footer.backToTop}
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
