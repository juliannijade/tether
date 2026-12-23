import Link from "next/link";
import BackButton from "@/components/BackButton";
import { urgentContacts } from "@/lib/data";

// Support contacts. Reachable from every screen, with no onboarding needed.
export default function Support() {
  return (
    <main className="flow">
      <div className="flow-top">
        <BackButton />
      </div>
      <h1 className="title">Support, anytime</h1>
      <p className="body">
        If you are in danger or need help right now, please contact one of these services.
        You do not need an account to use this page.
      </p>

      <ul className="stack">
        {urgentContacts.map((name) => (
          <li key={name} className="contact">
            <strong>{name}</strong>
            <span className="pending">[to be confirmed]</span>
          </li>
        ))}
        <li className="contact">
          <strong>TETHER Peer Support</strong>
          <span className="badge-planned">Planned</span>
          <span className="small">Not available yet. <Link href="/peer-support" className="btn-link">How it will work</Link></span>
        </li>
      </ul>

      <p className="small">TETHER is a self-reflection tool. It is not a diagnosis or a substitute for professional care.</p>
    </main>
  );
}
