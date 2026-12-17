import { ArrowUp, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { footer, ui } from "@/content";
import { Pebble } from "./Pebble";

const external = (href: string) => /^https?:\/\//.test(href);

/**
 * Footer: one tidy row of links (Explore, then Connect), then a quiet bottom line. My name, role, city and local
 * time are not repeated here: the hero and the side rail already say them.
 */
export function Footer() {
  const links = footer.groups.flatMap((g) => g.links);
  return (
    <footer className="site-footer">
      <div className="col pebble-perch">
        <Pebble />
      </div>
      <nav aria-label={footer.groups.map((g) => g.title).join(" and ")} className="col footer-links">
        <ul>
          {links.map((l) => (
            <li key={l.href}>
              {external(l.href) ? (
                <a href={l.href} target="_blank" rel="noopener noreferrer" className="footer-link">
                  {l.label}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="sr-only">{ui.newTab}</span>
                </a>
              ) : (
                <Link href={l.href} className="footer-link">
                  {l.label}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </nav>
      <div className="col footer-bottom">
        <p className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span>
            © {new Date().getFullYear()} {footer.copyright}
          </span>
          <span className="hidden items-center gap-1.5 md:inline-flex">
            <kbd className="keycap">⌘K</kbd> {footer.searchHint}
          </span>
        </p>
        <a href="#main" className="footer-link">
          {footer.backToTop}
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
