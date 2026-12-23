import Link from "next/link";

// Urgent support is always one tap away, even before onboarding.
export default function HelpLink() {
  return (
    <Link href="/support" className="help-link">
      Need help now?
    </Link>
  );
}
