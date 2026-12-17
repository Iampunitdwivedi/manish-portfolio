import { proof } from "@/content";
import { CountUp } from "../ui/CountUp";
import { SectionHeader } from "../ui/SectionHeader";

/** Three numbers in one clean row, each with its label and source. */
export function Proof() {
  return (
    <section id="proof" aria-labelledby="proof-title" className="section">
      <div className="container-x">
        <SectionHeader id="proof" label={proof.label} title={proof.title} lead={proof.lead} />
        <ul className="mt-8 grid gap-8 md:mt-10 md:grid-cols-3 md:gap-0">
          {proof.items.map((p, i) => (
            <li key={p.label} className={`reveal flex flex-col ${i > 0 ? "md:border-l md:border-hairline md:pl-8" : ""} ${i < 2 ? "md:pr-8" : ""}`}>
              <p className="text-[48px] font-semibold leading-none tracking-[-0.04em] text-text tnum md:text-[56px]">
                <CountUp to={p.value} suffix={p.suffix} />
              </p>
              <h3 className="mt-4 text-[15px] font-semibold text-text">{p.label}</h3>
              <p className="mt-1 t-small text-muted">{p.note}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
