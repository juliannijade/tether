import Link from "next/link";
import { CheckIcon, HeartIcon } from "@/components/Icons";

export default function Welcome() {
  return (
    <main className="welcome">
      <div className="welcome-visual" aria-hidden>
        <div className="ghost-card" />
        <div className="float-card float-card-a">
          <span className="dot" />
          <p>How do you stop overthinking small social interactions?</p>
          <small>16 answers • 400 views</small>
        </div>
        <div className="float-card float-card-b">
          <span className="dot warm" />
          <p>How do I lose it for everything at once?</p>
          <small>1k answers • 55k views</small>
        </div>
        <span className="badge badge-purple"><HeartIcon filled /></span>
        <span className="badge badge-yellow"><CheckIcon /></span>
      </div>

      <div className="welcome-copy">
        <h1 className="title left">
          Take a breath.<br />You&apos;re in a safe space
        </h1>
        <p className="body">
          This app helps you understand your emotions, track patterns, and feel supported along the way.
        </p>
        <Link href="/reflections" className="btn-primary">Get Started</Link>
        <Link href="/reflections" className="btn-link">Skip</Link>
      </div>
    </main>
  );
}
