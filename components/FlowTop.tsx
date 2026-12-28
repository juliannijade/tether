import Link from "next/link";
import HelpLink from "./HelpLink";
import SoundToggle from "./SoundToggle";

// Top row of every onboarding screen: Back, an optional step label, and the always-available help link.
export default function FlowTop({ back, step }: { back: string; step?: string }) {
  return (
    <>
      <div className="flow-top">
        <Link href={back} className="back">← Back</Link>
        <div className="top-actions">
          <SoundToggle />
          <HelpLink />
        </div>
      </div>
      {step && <p className="step">{step}</p>}
    </>
  );
}
