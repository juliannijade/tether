import Link from "next/link";
import HelpLink from "@/components/HelpLink";
import TetherlingMascot from "@/components/TetherlingMascot";
import Marquee from "@/components/Marquee";
import ReplayOnboardingButton from "@/components/ReplayOnboardingButton";

// Welcome
export default function Welcome() {
  return (
    <div className="welcome-page">
      <Marquee />
      <main className="welcome">
        <div className="welcome-visual">
          <TetherlingMascot expression="happy" className="tether-art" />
        </div>

        <div className="welcome-copy">
          <h1 className="title">Life is better, connected.</h1>
          <p className="body">
            Reflect on your social wellness and find small, real-world ways to reconnect with people around you.
          </p>
          <Link href="/consent" className="btn-primary">Get started</Link>
          <p className="welcome-note">This is a prototype. Nothing you enter is saved.</p>
        </div>
      </main>
      {/* Floats in the bottom-right corner, always reachable */}
      <div className="welcome-help">
        <ReplayOnboardingButton />
        <HelpLink />
      </div>
    </div>
  );
}
