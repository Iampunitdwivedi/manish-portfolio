import { companyLogos, journey } from "@/content";
import { CompanyIcon } from "../ui/CompanyIcon";

/**
 * The companies I've hired for and alongside: each one's real logo and name in a pill, on a slow, continuous
 * marquee that pauses under the pointer. With reduced motion it is a still, wrapped row.
 */
export function CompanyWall() {
  const row = journey.companies;
  const item = (c: string, copy: boolean) => (
    <li key={(copy ? "b-" : "a-") + c} className={`name-pill ${copy ? "marquee-copy" : ""}`} aria-hidden={copy || undefined}>
      {companyLogos[c] && <CompanyIcon org={c} />}
      {c}
    </li>
  );
  return (
    <div className="reveal mt-12">
      <p className="t-label">{journey.logoRowTitle}</p>
      <div className="marquee mt-3">
        <ul className="marquee-track">
          {row.map((c) => item(c, false))}
          {/* a second copy makes the loop seamless; hidden from assistive tech */}
          {row.map((c) => item(c, true))}
        </ul>
      </div>
    </div>
  );
}
