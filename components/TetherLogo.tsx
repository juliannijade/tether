// TETHER logo: two overlapping circles with three dots (one in each circle's
// center and one in the overlap). Uses currentColor so it follows the text color.
export function TetherMark({ size = 40 }: { size?: number }) {
  return (
    <svg
      width={size * 1.7}
      height={size}
      viewBox="0 0 102 60"
      fill="none"
      stroke="currentColor"
      strokeWidth="4.5"
      aria-hidden
    >
      <circle cx="31" cy="30" r="26" />
      <circle cx="71" cy="30" r="26" />
      <circle cx="31" cy="30" r="3.4" fill="currentColor" stroke="none" />
      <circle cx="51" cy="30" r="3.4" fill="currentColor" stroke="none" />
      <circle cx="71" cy="30" r="3.4" fill="currentColor" stroke="none" />
    </svg>
  );
}

// Full lockup: mark, TETHER wordmark, and tagline.
export function TetherLogo({ size = 56, tagline = true }: { size?: number; tagline?: boolean }) {
  return (
    <div className="tether-logo" role="img" aria-label="tether., Human Reconnection Platform">
      <TetherMark size={size} />
      <span className="tether-logo-word" aria-hidden>tether.</span>
      {tagline && <span className="tether-logo-tag" aria-hidden>HUMAN RECONNECTION PLATFORM</span>}
    </div>
  );
}
