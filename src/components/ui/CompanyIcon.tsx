import { AudioLines, Briefcase, Building, Car, Code, CreditCard, FlaskConical, GraduationCap, Package, Shirt, ShoppingCart, Users, Utensils, type LucideIcon } from "lucide-react";
import { SIX } from "@/lib/palette";

/** One white Lucide icon on a solid colour tile per company. No logos. */
const ICON: Record<string, [LucideIcon, number]> = {
  "Fireflies.ai": [AudioLines, 0],
  "Pesto Tech": [Code, 2],
  OYO: [Building, 4],
  "EdTech (stealth)": [GraduationCap, 3],
  "Anzy Careers": [Users, 1],
  "Astra HR Services": [Briefcase, 5],
  Amazon: [Package, 3],
  Flipkart: [ShoppingCart, 5],
  Uber: [Car, 1],
  Swiggy: [Utensils, 0],
  "Walmart Labs": [FlaskConical, 2],
  Myntra: [Shirt, 4],
  Visa: [CreditCard, 5],
};

export function CompanyIcon({ org }: { org: string }) {
  const [Icon, i] = ICON[org] ?? [Briefcase, 5];
  return (
    <span className="co-icon co-solid" style={{ "--c": SIX[i] } as React.CSSProperties} aria-hidden="true">
      <Icon className="co-glyph" strokeWidth={2} />
    </span>
  );
}
