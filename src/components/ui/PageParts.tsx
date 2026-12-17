/** Every inner page opens the same way: one title (Newsreader 36px) and one grey line. */
export function PageHeader({ title, lead }: { crumb?: string; title: string; lead: string }) {
  return (
    <header className="col page-head">
      <h1 className="t-h2">{title}</h1>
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
