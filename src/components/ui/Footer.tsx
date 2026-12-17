import { ArrowUp } from "lucide-react";
import { footer } from "@/content";

/**
 * Footer: one quiet line. The dock lists every page, the rail (or the phone menu) has my profiles, and the hero
 * says who I am, so the footer only adds ©, the ⌘K hint and Back to top.
 */
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="col footer-bottom">
        <p className="flex flex-wrap items-center gap-x-5 gap-y-1">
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
