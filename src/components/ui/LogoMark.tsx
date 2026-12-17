/**
 * The site mark: a squircle in the site's one accent with a single-stroke "M".
 * It follows the accent token, so it is the same coral-red as links and the hero line in each theme.
 * The favicon (app/icon.svg), home-screen icon and share image use the light-theme accent, #d2361f.
 */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="16" fill="var(--ember)" />
      <path d="M18 44V21.5l14 15 14-15V44" fill="none" stroke="var(--on-ember)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
