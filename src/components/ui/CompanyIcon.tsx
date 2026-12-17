import { AudioLines, Briefcase, Building, Code, GraduationCap, Users, type LucideIcon } from "lucide-react";

/** One outline icon per company (no logos): grey, 18px, in identical 32px tiles. */
const ICON: Record<string, LucideIcon> = {
  "Fireflies.ai": AudioLines,
  "Pesto Tech": Code,
  OYO: Building,
  "EdTech (stealth)": GraduationCap,
  "Anzy Careers": Users,
  "Astra HR Services": Briefcase,
};

export function CompanyIcon({ org }: { org: string }) {
  const Icon = ICON[org] ?? Briefcase;
  return (
    <span className="co-icon" aria-hidden="true">
      <Icon className="co-glyph" strokeWidth={1.75} />
    </span>
  );
}
