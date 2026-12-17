import { AudioLines, Briefcase, Building, Code, GraduationCap, Users, type LucideIcon } from "lucide-react";
import Image from "next/image";
import { companyLogos, work } from "@/content";

/** Where a company has no logo file, an outline icon in its own colour stands in. */
const ICON: Record<string, LucideIcon> = {
  "Fireflies.ai": AudioLines,
  "Pesto Tech": Code,
  OYO: Building,
  "EdTech (stealth)": GraduationCap,
  "Anzy Careers": Users,
  "Astra HR Services": Briefcase,
};

/** One 32px white tile for every company: the real logo where we have it, otherwise a coloured outline icon. */
export function CompanyIcon({ org }: { org: string }) {
  const logo = companyLogos[org];
  if (logo) {
    return (
      <span className="co-icon co-logo" aria-hidden="true">
        <Image src={logo.src} alt="" width={40} height={40} className="co-img" />
      </span>
    );
  }
  const Icon = ICON[org] ?? Briefcase;
  const c = work.find((w) => w.org === org)?.color ?? "#5f5f68";
  return (
    <span className="co-icon co-tint" style={{ "--c": c } as React.CSSProperties} aria-hidden="true">
      <Icon className="co-glyph" strokeWidth={1.75} />
    </span>
  );
}
