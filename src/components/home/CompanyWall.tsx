import { companyLogos, journey } from "@/content";
import { CompanyIcon } from "../ui/CompanyIcon";

/** The companies I've hired for and alongside: each one's real logo and name, on one still, wrapped row. */
export function CompanyWall() {
  return (
    <div className="reveal mt-12">
      <p className="t-label">{journey.logoRowTitle}</p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {journey.companies.map((c) => (
          <li key={c} className="name-pill">
            {companyLogos[c] && <CompanyIcon org={c} />}
            {c}
          </li>
        ))}
      </ul>
    </div>
  );
}
