import { ArrowUp } from "lucide-react";
import { footer } from "@/content";

/**
 * Footer: one quiet line. The dock lists every page, the rail (or the phone menu) has my profiles, and the hero
 * says who I am, so the footer only adds © and Back to top.
 */
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="col footer-bottom">
        <p>
          © {new Date().getFullYear()} {footer.copyright}
        </p>
        <a href="#main" className="footer-link">
          {footer.backToTop}
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
