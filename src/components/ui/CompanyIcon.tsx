import { Briefcase, GraduationCap, type LucideIcon } from "lucide-react";
import Image from "next/image";
import { companyLogos } from "@/content";

/** Companies with no logo file get an icon in their colour, on the same white tile as the logos. */
const FALLBACK: Record<string, [LucideIcon, string]> = {
  "EdTech (stealth)": [GraduationCap, "#925700"],
  "Astra HR Services": [Briefcase, "#185fa5"],
};

/** Every company's real logo on one 36px white tile (an icon tile where there is no logo file). */
export function CompanyIcon({ org }: { org: string }) {
  const logo = companyLogos[org];
  if (logo) {
    return (
      <span className="brand-tile" aria-hidden="true">
        <Image src={logo.src} alt="" width={40} height={40} loading="eager" className="co-img" />
      </span>
    );
  }
  const [Icon, c] = FALLBACK[org] ?? [Briefcase, "#5f5f68"];
  return (
    <span className="brand-tile" style={{ color: c }} aria-hidden="true">
      <Icon className="co-glyph" strokeWidth={2} />
    </span>
  );
}
