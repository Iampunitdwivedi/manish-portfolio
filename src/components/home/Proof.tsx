import { Handshake, Star, Timer, type LucideIcon } from "lucide-react";
import { proof } from "@/content";
import { ToneTile } from "../ui/ToneTile";
import { CountUp } from "../ui/CountUp";
import { SectionHeader } from "../ui/SectionHeader";

/** One icon and colour per number, in the order of proof.items. */
const LOOKS: { icon: LucideIcon; c: string }[] = [
  { icon: Handshake, c: "#f0642e" },
  { icon: Star, c: "#e0a100" },
  { icon: Timer, c: "#2f6fec" },
];

/** Three numbers in one quiet row, each with its icon, colour and source. */
export function Proof() {
  return (
    <section id="proof" aria-labelledby="proof-title" className="section border-t border-hairline">
      <div className="container-x">
        <SectionHeader id="proof" label={proof.label} title={proof.title} lead={proof.lead} />
        <ul className="mt-8 grid gap-6 md:mt-16 md:grid-cols-3 md:gap-0">
          {proof.items.map((p, i) => (
            <li
              key={p.label}
              className={`reveal flex flex-col border-t border-hairline pt-5 md:border-t-0 md:pt-0 ${i > 0 ? "md:border-l md:pl-8" : ""} ${i < 2 ? "md:pr-8" : ""}`}
              style={{ "--c": (LOOKS[i] ?? LOOKS[0]).c } as React.CSSProperties}
            >
              <ToneTile icon={(LOOKS[i] ?? LOOKS[0]).icon} c={(LOOKS[i] ?? LOOKS[0]).c} size="lg" />
              <p className="mt-5 text-[44px] font-semibold leading-none tracking-[-0.045em] text-text tnum md:text-[64px]">
                <CountUp to={p.value} suffix={p.suffix} />
              </p>
              <h3 className="tone-label mt-3 md:mt-4">{p.label}</h3>
              <p className="mt-1 t-small text-muted">{p.note}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
