import PeerSupport from "@/components/screens/PeerSupport";
import { urgentContacts } from "@/lib/data";

// Support: professional and urgent contacts first, then peer support.
// Reachable from every screen with no onboarding. No contact details have been verified,
// so every contact is marked as pending.
export default function Support() {
  return (
    <>
      <div className="page">
        <h1 className="title">Support, anytime</h1>
        <p className="body">
          If you are in danger or need help right now, please contact one of these services.
          You do not need an account to use this page.
        </p>

        <h2 className="h2">Professional and urgent support</h2>
        <ul className="grid full">
          {urgentContacts.map((name) => (
            <li key={name} className="contact">
              <strong>{name}</strong>
              <span className="pending">[to be confirmed]</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="section-gap">
        <PeerSupport />
      </div>
    </>
  );
}
