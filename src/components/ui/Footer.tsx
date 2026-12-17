import { ArrowUp, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { footer, ui } from "@/content";
import { LocalTime } from "./LocalTime";
import Image from "next/image";
import { Pebble } from "./Pebble";

const external = (href: string) => /^https?:\/\//.test(href);
const linkCls = "inline-flex min-h-11 items-center gap-1 text-[13px] text-muted transition-colors duration-150 hover:text-text";

/** Footer: Pebble sitting quietly on the line above, my avatar with name and role on the left, the links in two
    labelled groups on the right, then a quiet bottom line. */
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="col pebble-perch">
        <Pebble />
      </div>
      <div className="col grid gap-8 py-10 sm:grid-cols-[1fr_auto] sm:gap-12">
        <div className="flex items-center gap-3">
          <Image src="/avatar-face.jpg" alt="" width={48} height={48} className="footer-avatar" />
          <div>
            <p className="text-[15px] font-medium text-text">{footer.copyright}</p>
            <p className="t-small text-muted">{footer.tagline}</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-10">
          {footer.groups.map((g) => (
            <nav key={g.title} aria-label={g.title}>
              <p className="text-[12px] text-muted">{g.title}</p>
              <ul className="mt-1">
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
      <div className="col flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-dashed border-hairline-strong pb-32 pt-3">
        <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-muted">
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
