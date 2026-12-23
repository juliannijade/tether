import Link from "next/link";
import HelpLink from "@/components/HelpLink";

// Welcome
export default function Welcome() {
  return (
    <main className="welcome">
      <div className="welcome-help"><HelpLink /></div>
      <div className="welcome-visual" aria-hidden>
        <svg viewBox="0 0 400 300" className="tether-art">
          <path d="M110 170 C 160 250, 240 250, 290 170" stroke="#6f5bd0" strokeWidth="5" strokeLinecap="round" fill="none" strokeDasharray="2 12" />
          <circle cx="110" cy="130" r="64" fill="#b9a8f5" />
          <circle cx="290" cy="130" r="64" fill="#f5cf63" />
          <circle cx="90" cy="120" r="7" fill="#26222d" />
          <circle cx="130" cy="120" r="7" fill="#26222d" />
          <path d="M92 146 q18 16 36 0" stroke="#fff" strokeWidth="6" strokeLinecap="round" fill="none" />
          <circle cx="270" cy="120" r="7" fill="#26222d" />
          <circle cx="310" cy="120" r="7" fill="#26222d" />
          <path d="M272 146 q18 16 36 0" stroke="#fff" strokeWidth="6" strokeLinecap="round" fill="none" />
        </svg>
      </div>

      <div className="welcome-copy">
        <p className="eyebrow">TETHER</p>
        <h1 className="title">Life is better, connected.</h1>
        <p className="body">
          The Human Reconnection Platform. Reflect on your social wellness and find small,
          real-world ways to reconnect with people around you.
        </p>
        <Link href="/consent" className="btn-primary">Get started</Link>
        <p className="welcome-note">This is a prototype. Nothing you enter is saved.</p>
      </div>
    </main>
  );
}
