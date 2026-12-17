import { Briefcase, Lock, type LucideIcon } from "lucide-react";
import Image from "next/image";
import { companyLogos, work } from "@/content";

/** Neutral stand-ins for companies with no logo on file. */
const STAND_IN: Record<string, LucideIcon> = { lock: Lock, briefcase: Briefcase };

/**
 * One container for every company mark on the site: 32px, white, 1px light border, 8px radius, with the official
 * logo file centred at about 20px. A logo with its own background keeps it, inside the same container.
 * No logo on file: a neutral icon (a lock for the stealth start-up, a briefcase otherwise), never letters.
 */
export function CompanyIcon({ org }: { org: string }) {
  const logo = companyLogos[org];
  if (logo) {
    return (
      <span className="co-icon" aria-hidden="true">
        <Image src={logo.src} alt="" width={40} height={40} className="co-img" />
      </span>
    );
  }
  const Icon = STAND_IN[work.find((w) => w.org === org)?.icon ?? ""] ?? Briefcase;
  return (
    <span className="co-icon" aria-hidden="true">
      <Icon className="co-glyph" strokeWidth={1.75} />
    </span>
  );
}
