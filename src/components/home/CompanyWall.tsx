import Image from "next/image";
import { companyLogos, journey } from "@/content";

/**
 * The companies I've hired for and alongside: each one's real logo and name in a pill, on a slow, continuous
 * marquee that pauses under the pointer. With reduced motion it is a still, wrapped row.
 */
export function CompanyWall() {
  const row = journey.companies;
  const item = (c: string, copy: boolean) => {
    const logo = companyLogos[c];
    return (
      <li key={(copy ? "b-" : "a-") + c} className={`name-pill ${copy ? "marquee-copy" : ""}`} aria-hidden={copy || undefined}>
        {logo && (
          <span className={`logo-tile h-7 w-7 ${logo.full ? "" : "logo-tile-pad"}`} aria-hidden="true">
            <Image src={logo.src} alt="" width={112} height={112} loading="eager" className="h-full w-full object-contain" />
          </span>
        )}
        {c}
      </li>
    );
  };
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
