"use client";

import Link from "next/link";
import { useAppState } from "@/components/AppState";
import FlowTop from "@/components/FlowTop";
import { struggleOptions } from "@/lib/data";

// Step 6: My challenges. Choose any, or skip.
export default function MyChallenges() {
  const { struggles, toggleStruggle, clearStruggles } = useAppState();
  const chosen = struggles.length > 0; // Continue needs at least one choice; otherwise Skip is the way forward

  return (
    <main className="flow">
      <FlowTop back="/belonging" step="Step 6 of 8" />
      <h1 className="title">What makes connecting hard?</h1>
      <p className="body">Choose any that fit, or skip. This only helps suggest activities. It doesn&apos;t change your score.</p>

      <div className="panel">
        <div className="chips" role="group" aria-label="My challenges">
          {struggleOptions.map((o) => {
            const on = struggles.includes(o.id);
            return (
              <button key={o.id} className={`chip${on ? " is-on" : ""}`} aria-pressed={on} onClick={() => toggleStruggle(o.id)}>
                {o.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="actions">
        <Link href="/goals" className="btn-primary" aria-disabled={!chosen} tabIndex={chosen ? 0 : -1}>Continue</Link>
        <Link href="/goals" className="btn-secondary" onClick={clearStruggles}>Skip</Link>
        {!chosen && <p className="small center">Choose at least one to continue, or skip if none fit.</p>}
      </div>
    </main>
  );
}
