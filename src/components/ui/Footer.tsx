import { ArrowUp, ArrowUpRight } from "lucide-react";
import { closing, footer, ui } from "@/content";

/**
 * Footer: one quiet line. The dock already lists every page and the hero and rail say who and where I am,
 * so the footer only adds © , my two profiles, the ⌘K hint and Back to top.
 */
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="col footer-bottom">
        <p className="flex flex-wrap items-center gap-x-5 gap-y-1">
          <span>
            © {new Date().getFullYear()} {footer.copyright}
          </span>
          {closing.links.map((l) => (
            <a key={l.id} href={l.href} target="_blank" rel="noopener noreferrer" className="footer-link">
              {l.label}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="sr-only">{ui.newTab}</span>
            </a>
          ))}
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
