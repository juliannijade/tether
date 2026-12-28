import Link from "next/link";
import HelpLink from "@/components/HelpLink";
import SoundToggle from "@/components/SoundToggle";
import InteractiveTetherling from "@/components/InteractiveTetherling";
import Marquee from "@/components/Marquee";

// Welcome
export default function Welcome() {
  return (
    <div className="welcome-page">
      <Marquee />
      <main className="welcome">
        <div className="welcome-visual">
          <InteractiveTetherling className="tether-art" />
        </div>

        <div className="welcome-copy">
          <h1 className="title">Life is better, connected.</h1>
          <p className="body">
            Reflect on your social wellness and find small, real-world ways to reconnect with people around you.
          </p>
          <Link href="/consent" className="btn-primary">Get started</Link>
          <p className="welcome-note">This is a prototype. Nothing is sent anywhere, and your answers clear when you close this tab.</p>
        </div>
      </main>
      {/* Floats in the bottom-right corner, always reachable */}
      <div className="welcome-help"><SoundToggle /><HelpLink /></div>
    </div>
  );
}
