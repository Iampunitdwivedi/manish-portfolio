import Image from "next/image";
import { ThemeToggle } from "./ThemeToggle";

/** Every inner page opens like Home: my avatar card with the theme button across from it, then the title (Newsreader 34px) and one grey line. */
export function PageHeader({ title, lead }: { crumb?: string; title: string; lead: string }) {
  return (
    <header className="col page-head">
      <div className="head-row">
        <span className="avatar-card">
          <Image src="/avatar-face.jpg" alt="" width={192} height={192} loading="eager" className="h-full w-full object-cover" />
        </span>
        <ThemeToggle />
      </div>
      <h1 className="t-h2 mt-[52px]">{title}</h1>
      <p className="body mt-3">{lead}</p>
    </header>
  );
}

/** A section: Newsreader 20px heading, an optional grey line, then simple rows. */
export function Section({ id, title, lead, children }: { id: string; title: string; lead?: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="container-x page-sec reveal">
      <h2 id={`${id}-title`} className="sec-title">
        {title}
      </h2>
      {lead && <p className="sec-lead">{lead}</p>}
      <div className="mt-6">{children}</div>
    </section>
  );
}
