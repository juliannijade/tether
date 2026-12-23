import Link from "next/link";

// Shown on every result screen.
export default function SupportNudge() {
  return (
    <div className="callout support-nudge">
      <p>Want to talk to someone? You can see support contacts anytime.</p>
      <Link href="/support" className="btn-link">See support contacts</Link>
    </div>
  );
}
