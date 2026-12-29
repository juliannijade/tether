// tether logo, final version.
//
//  - The mark: two overlapping circles (two people, tethered together) with three dots: one in each
//    circle and one where they meet. It uses currentColor, so it follows the text colour (brand purple).
//  - The wordmark: "tether" in lowercase, with no dot, set in the heading font (Plus Jakarta Sans, extra bold).
//  - The name is always written "tether", in lowercase, everywhere (for example "tether Match").
//  - Files: app/icon.svg is the browser-tab icon, and public/logo/tether-mark.svg is the mark on its own.

export const WORDMARK = "tether";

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

// Mark and wordmark side by side. Used in the sidebar and the app header, so the logo is defined once.
// The parent supplies the layout (gap, colour, font size).
export function TetherWordmark({ size = 26 }: { size?: number }) {
  return (
    <>
      <TetherMark size={size} />
      <span>{WORDMARK}</span>
    </>
  );
}

// Full lockup: mark, wordmark and tagline.
export function TetherLogo({ size = 56, tagline = true }: { size?: number; tagline?: boolean }) {
  return (
    <div className="tether-logo" role="img" aria-label="tether, the Human Reconnection Platform">
      <TetherMark size={size} />
      <span className="tether-logo-word" aria-hidden>{WORDMARK}</span>
      {tagline && <span className="tether-logo-tag" aria-hidden>HUMAN RECONNECTION PLATFORM</span>}
    </div>
  );
}
