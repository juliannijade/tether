"use client";

import { useState } from "react";
import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { useAppState } from "@/components/AppState";
import SupportNudge from "@/components/SupportNudge";
import { challenges, feelings } from "@/lib/data";

const replies: Record<string, string> = {
  "Yes, more connected": "That's lovely. Small moments like this add up.",
  "A little": "Every little bit counts. You showed up for someone.",
  "Not really": "That's okay. Not every moment clicks, and trying still matters.",
};

export default function ChallengeDetail() {
  const { id } = useParams<{ id: string }>();
  const challenge = challenges.find((c) => c.id === id);
  const { done, markDone } = useAppState();
  const [stage, setStage] = useState<"intro" | "reflect" | "thanks">(done[id] ? "thanks" : "intro");
  const [feeling, setFeeling] = useState<string | null>(done[id] ?? null);

  if (!challenge) notFound();

  return (
    <div className="page">
      <div className="flow-top"><Link href="/challenges" className="back">← All challenges</Link></div>

      <div className="challenge-card">
        <p className="eyebrow">RECONNECTION CHALLENGE</p>
        <h1 className="title">{challenge.title}</h1>
        <p className="lead">{challenge.text}</p>
        <p className="meta">{challenge.minutes} minutes · {challenge.tag}</p>
      </div>

      {stage === "intro" && (
        <>
          <div className="panel">
            <p className="body">Go at your own pace. When you have done it, come back and reflect for a moment.</p>
            <p className="small">No photos, proof or public posting needed.</p>
          </div>
          <button className="btn-primary" onClick={() => setStage("reflect")}>I did it</button>
        </>
      )}

      {stage === "reflect" && (
        <div className="panel">
          <h2 className="h2">Did it make you feel more connected?</h2>
          <div className="stack" role="radiogroup" aria-label="How did it feel">
            {feelings.map((f) => (
              <button key={f} role="radio" aria-checked={feeling === f} className="option" onClick={() => setFeeling(f)}>
                {f}
              </button>
            ))}
          </div>
          <div className="field">
            <label htmlFor="note">One thing you noticed (optional)</label>
            <textarea id="note" />
            <p className="small">This stays on this screen and is not saved.</p>
          </div>
          <button
            className="btn-primary"
            disabled={!feeling}
            onClick={() => { if (feeling) { markDone(challenge.id, feeling); setStage("thanks"); } }}
          >
            Save reflection
          </button>
        </div>
      )}

      {stage === "thanks" && feeling && (
        <>
          <div className="callout warm">
            <strong>Thanks for reflecting.</strong>
            <p>{replies[feeling]}</p>
          </div>
          <SupportNudge />
          <div className="stack">
            <Link href="/journey" className="btn-primary">See my journey</Link>
            <Link href="/challenges" className="btn-secondary">Try another challenge</Link>
          </div>
        </>
      )}
    </div>
  );
}
