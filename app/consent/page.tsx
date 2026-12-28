"use client";

import Link from "next/link";
import { useAppState } from "@/components/AppState";
import FlowTop from "@/components/FlowTop";

export default function Consent() {
  const { adult, setAdult } = useAppState();
  return (
    <main className="flow">
      <FlowTop back="/" step="Step 2 of 8" />
      <h1 className="title">Before we begin</h1>
      <div className="panel">
        <ul className="bullets">
          <li>You are welcome here exactly as you are. Share only what feels right, and skip anything you like.</li>
          <li>tether helps you reflect on your social wellness. It is not therapy, medical advice or a diagnosis.</li>
          <li>Your Connection Score and Journey are private to you. They are never shared or ranked.</li>
          <li>Joining Circles, Match or any activity is always your choice.</li>
          <li>This is a prototype. Nothing is sent anywhere. Your answers stay in this browser tab and clear when you close it.</li>
        </ul>
        <label className="checkbox">
          <input type="checkbox" checked={adult} onChange={(e) => setAdult(e.target.checked)} />
          I am 18 or older
        </label>
      </div>
      <div className="actions">
        <Link href="/guide" className="btn-primary" aria-disabled={!adult} tabIndex={adult ? 0 : -1}>
          Continue
        </Link>
        {!adult && <p className="small center">Tick the box to continue.</p>}
      </div>
    </main>
  );
}
