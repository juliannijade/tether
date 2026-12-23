import Link from "next/link";
import HelpLink from "@/components/HelpLink";
import Mascot from "@/components/Mascot";
import { TetherLogo } from "@/components/TetherLogo";

// Welcome
export default function Welcome() {
  return (
    <main className="welcome">
      <div className="welcome-help"><HelpLink /></div>
      <div className="welcome-visual" aria-hidden>
        <Mascot className="tether-art" />
      </div>

      <div className="welcome-copy">
        <TetherLogo />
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
