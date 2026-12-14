import { journey } from "@/content";

/**
 * The companies I've hired for and alongside, as plain name pills on a slow marquee that pauses under the pointer.
 * No logo images, so it matches the quiet pills used across the site. With reduced motion it is a still, wrapped row.
 */
export function CompanyWall() {
  const row = journey.companies;
  const item = (c: string, copy: boolean) => (
    <li key={(copy ? "b-" : "a-") + c} className={`name-pill ${copy ? "marquee-copy" : ""}`} aria-hidden={copy || undefined}>
      {c}
    </li>
  );
  return (
    <div className="reveal mt-20 md:mt-28">
      <p className="t-label">{journey.logoRowTitle}</p>
      <div className="marquee mt-6">
        <ul className="marquee-track">
          {row.map((c) => item(c, false))}
          {/* a second copy makes the loop seamless; hidden from assistive tech */}
          {row.map((c) => item(c, true))}
        </ul>
      </div>
    </div>
  );
}
