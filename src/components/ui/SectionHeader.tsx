/**
 * Section heading: a short title, then one small grey line under it. Left-aligned everywhere except hero and closing.
 * `label` stays in the content for the command menu; it is not shown here.
 */
export function SectionHeader({
  id,
  title,
  lead,
  aside,
}: {
  id: string;
  label?: string;
  title: string;
  lead?: string;
  aside?: React.ReactNode;
}) {
  return (
    <div className="reveal flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        <h2 id={`${id}-title`} className="t-section">
          {title}
        </h2>
        {lead && <p className="measure mt-2 text-muted">{lead}</p>}
      </div>
      {aside}
    </div>
  );
}
